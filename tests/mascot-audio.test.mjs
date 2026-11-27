import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PlaybackController } from './.compiled/PlaybackController.js'
import { AUDIO_TRACKS, frameAt, cueAt } from './.compiled/audioTimeline.js'
class FakeMedia extends EventTarget {
  src='';currentTime=0;duration=NaN;paused=true;ended=false;error=null;playbackRate=1;playCalls=0;pauseCalls=0;loads=0;maxActive=0;active=0;mode='ok';pending=[];eventNames=new Set()
  addEventListener(name,listener){this.eventNames.add(name);super.addEventListener(name,listener)}
  load(){this.loads++;this.currentTime=0;this.ended=false;this.error=null;this.paused=true}
  pause(){this.pauseCalls++;this.paused=true;this.active=0;this.dispatchEvent(new Event('pause'))}
  play(){this.playCalls++;
    if(this.mode==='denied')return Promise.reject(Object.assign(new Error('blocked'),{name:'NotAllowedError'}))
    if(this.mode==='broken'){this.error={code:4};this.dispatchEvent(new Event('error'));return Promise.reject(new Error('unsupported'))}
    this.paused=false;this.active++;this.maxActive=Math.max(this.maxActive,this.active)
    if(this.mode==='pending')return new Promise((resolve,reject)=>this.pending.push({resolve,reject}))
    this.dispatchEvent(new Event('playing'));return Promise.resolve()
  }
  advance(t){this.currentTime=t;this.dispatchEvent(new Event('timeupdate'))}
  end(){this.currentTime=AUDIO_TRACKS[this.src.includes('inquiry')?'inquiry':'intro'].duration;this.ended=true;this.paused=true;this.active=0;this.dispatchEvent(new Event('ended'));this.dispatchEvent(new Event('pause'))}
}
function setup(){let now=0;const media=new FakeMedia();const controller=new PlaybackController(media,{now:()=>now,autoTick:false});return {media,c:controller,advance(ms){now+=ms;controller.sample()}}}
const settle=()=>new Promise(r=>setTimeout(r,0))
test('initial visual visit never calls play and follows the recording cue clock',()=>{const{c,media,advance}=setup();c.startSilentIntro();assert.equal(media.playCalls,0);advance(2450);assert.equal(c.snapshot().cueIndex,1);advance(5700);assert.equal(c.snapshot().cueIndex,2);advance(5300);assert.equal(c.snapshot().cueIndex,3);advance(3000);assert.equal(c.snapshot().introComplete,true);assert.equal(media.playCalls,0);c.destroy()})
test('Voice on during silent intro calls play synchronously and resets everything to zero',()=>{const{c,media,advance}=setup();c.startSilentIntro();advance(9000);const run=c.snapshot().runId;c.enableVoice();assert.equal(media.playCalls,1);assert.equal(media.currentTime,0);assert.equal(c.snapshot().cueIndex,0);assert.equal(c.snapshot().introComplete,false);assert.equal(c.snapshot().runId,run+1);assert.equal(c.snapshot().phase,'playing');c.startSilentIntro();assert.equal(c.snapshot().runId,run+1);c.destroy()})
test('audio cues advance from media.currentTime, not wall time or caption estimates',()=>{const{c,media,advance}=setup();c.enableVoice();advance(90000);assert.equal(c.snapshot().cueIndex,0);media.advance(3);assert.equal(c.snapshot().cueIndex,1);media.advance(8.2);assert.equal(c.snapshot().cueIndex,2);media.advance(13.5);assert.equal(c.snapshot().cueIndex,3);media.end();assert.equal(c.snapshot().introComplete,true);assert.equal(c.snapshot().cueIndex,4);assert.equal(c.playbackFrame().active,false);c.destroy()})
test('Voice on after completion restarts the full intro',()=>{const{c,media}=setup();c.enableVoice();media.end();assert.equal(c.snapshot().introPlayed,true);c.enableVoice();assert.equal(c.snapshot().introComplete,false);assert.equal(c.snapshot().cueIndex,0);assert.equal(media.currentTime,0);assert.match(media.src,/mascot-intro.mp3$/);c.destroy()})
test('mute halfway stops media/mouth and lets silent visuals finish from that point',()=>{const{c,media,advance}=setup();c.enableVoice();media.advance(7);c.mute();assert.equal(media.paused,true);assert.equal(c.snapshot().voiceEnabled,false);assert.equal(c.playbackFrame().active,false);advance(2000);assert.equal(c.snapshot().cueIndex,2);advance(10000);assert.equal(c.snapshot().introComplete,true);c.destroy()})
test('ordinary scrolling/viewport events cannot cancel this transport',()=>{const{c,media}=setup();c.enableVoice();const pauses=media.pauseCalls;const documentEvents=new EventTarget();for(const name of ['scroll','resize','visibilitychange','blur'])documentEvents.dispatchEvent(new Event(name));media.advance(8.2);assert.equal(media.paused,false);assert.equal(c.snapshot().phase,'playing');assert.equal(media.pauseCalls,pauses);assert.equal(c.snapshot().cueIndex,2);assert.ok([...media.eventNames].every(e=>!['scroll','resize','visibilitychange'].includes(e)));c.destroy()})
test('inquiry is guarded during the entire intro',()=>{const{c,media}=setup();c.enableVoice();for(const t of [0,2.4,8.1,13.4,15.2]){media.advance(t);assert.equal(c.activateInquiry(),false)}assert.equal(media.playCalls,1);c.destroy()})
test('inquiry uses its MP3, never overlaps intro, and repeated activation cannot restart it',()=>{const{c,media}=setup();c.enableVoice();media.end();assert.equal(c.activateInquiry(),true);assert.match(media.src,/mascot-inquiry.mp3$/);assert.equal(media.currentTime,0);const plays=media.playCalls;for(let i=0;i<10;i++)assert.equal(c.activateInquiry(),false);assert.equal(media.playCalls,plays);assert.equal(media.maxActive,1);media.advance(2);assert.equal(c.playbackFrame().kind,'inquiry');assert.equal(c.snapshot().introComplete,true);c.destroy()})
test('inquiry cooldown blocks repeated hover after ending but allows a later activation',()=>{const{c,media,advance}=setup();c.enableVoice();media.end();c.activateInquiry();media.end();assert.equal(c.activateInquiry(),false);advance(12001);assert.equal(c.activateInquiry(),true);c.destroy()})
test('Voice on in an open inquiry explicitly starts inquiry at zero, including after mute',()=>{const{c,media,advance}=setup();c.startSilentIntro();advance(17000);c.enableVoice('inquiry');assert.match(media.src,/inquiry/);media.advance(3);c.mute();c.enableVoice('inquiry');assert.equal(media.currentTime,0);assert.equal(c.snapshot().kind,'inquiry');assert.equal(c.snapshot().introComplete,true);assert.equal(media.maxActive,1);c.destroy()})
test('late rejection from an interrupted play cannot cancel a newer playback',async()=>{const{c,media}=setup();media.mode='pending';c.enableVoice();const first=media.pending[0];c.mute();c.enableVoice();first.reject(Object.assign(new Error('old'),{name:'NotAllowedError'}));await settle();assert.equal(c.snapshot().voiceEnabled,true);assert.equal(c.snapshot().error,'');media.dispatchEvent(new Event('playing'));media.pending[1].resolve();await settle();assert.equal(c.snapshot().phase,'playing');assert.equal(media.maxActive,1);c.destroy()})
test('autoplay denial has a visible retry error and never runs a speaking mouth',async()=>{const{c,media,advance}=setup();media.mode='denied';c.enableVoice();await settle();assert.match(c.snapshot().error,/blocked/);assert.equal(c.snapshot().voiceEnabled,false);assert.equal(c.playbackFrame().active,false);advance(17000);assert.equal(c.snapshot().introComplete,true);media.mode='ok';c.enableVoice();assert.equal(media.currentTime,0);assert.equal(c.snapshot().error,'');c.destroy()})
test('missing/unsupported file error falls back to silent captions with retry',async()=>{const{c,media}=setup();media.mode='broken';c.enableVoice();await settle();assert.match(c.snapshot().error,/could not play/);assert.equal(c.snapshot().phase,'silent');assert.equal(c.playbackFrame().active,false);c.destroy()})
test('buffering stops the mouth, preserves time, and resumes on playing',()=>{const{c,media,advance}=setup();c.enableVoice();media.advance(3);media.dispatchEvent(new Event('waiting'));assert.equal(c.snapshot().phase,'buffering');assert.equal(c.playbackFrame().active,false);advance(9000);assert.equal(c.snapshot().cueIndex,1);media.dispatchEvent(new Event('playing'));assert.equal(c.snapshot().phase,'playing');assert.equal(c.playbackFrame().active,true);c.destroy()})
test('OS/browser pause is reported and requires a fresh user activation',()=>{const{c,media}=setup();c.enableVoice();media.advance(3);media.pause();assert.match(c.snapshot().error,/Playback paused/);assert.equal(c.snapshot().voiceEnabled,false);assert.equal(c.playbackFrame().active,false);c.destroy()})
test('rapid toggles keep one media instance, reset at zero, and never leave a stuck mouth',async()=>{const{c,media}=setup();for(let i=0;i<30;i++){c.enableVoice();media.advance(.4);c.mute()}await settle();assert.equal(media.maxActive,1);assert.equal(c.snapshot().voiceEnabled,false);assert.equal(c.playbackFrame().active,false);assert.equal(media.paused,true);c.enableVoice();assert.equal(media.currentTime,0);assert.equal(c.snapshot().phase,'playing');c.destroy()})
test('unmount cancels audio and ignores pending promises/events',async()=>{const{c,media}=setup();media.mode='pending';c.enableVoice();const pending=media.pending[0];c.destroy();pending.resolve();media.dispatchEvent(new Event('playing'));await settle();assert.equal(media.paused,true);assert.equal(c.playbackFrame().active,false)})
test('amplitude data closes the mouth in real pauses and cue boundaries follow measured pauses',()=>{assert.equal(cueAt(2.4),0);assert.equal(cueAt(2.402),1);assert.equal(cueAt(13.35),3);assert.ok(frameAt('intro',2.1,true).level<.09);assert.ok(frameAt('intro',7.8,true).level<.09);assert.equal(frameAt('intro',3,false).level,0);assert.ok(AUDIO_TRACKS.intro.duration>15&&AUDIO_TRACKS.intro.duration<16);assert.ok(AUDIO_TRACKS.inquiry.duration>4&&AUDIO_TRACKS.inquiry.duration<5)})

test('automatic intro attempts exactly once and remains visually idle until real playback', async () => {
  const { c, media, advance } = setup()
  media.mode = 'pending'
  c.attemptIntro()
  advance(300)
  c.attemptIntro()
  assert.equal(media.playCalls, 1)
  assert.equal(c.snapshot().cueIndex, -1)
  assert.equal(c.snapshot().introPlayed, false)
  assert.equal(c.playbackFrame().active, false)
  media.dispatchEvent(new Event('playing'))
  media.pending[0].resolve()
  await settle()
  assert.equal(c.snapshot().cueIndex, 0)
  assert.equal(c.snapshot().introPlayed, true)
  c.destroy()
})

test('blocked autoplay falls back to captions and retries only from an explicit action', async () => {
  const { c, media, advance } = setup()
  media.mode = 'denied'
  c.attemptIntro()
  await settle()
  advance(3000)
  c.attemptIntro()
  assert.equal(media.playCalls, 1)
  assert.equal(c.snapshot().cueIndex, 1)
  assert.equal(c.snapshot().introPlayed, false)
  media.mode = 'ok'
  c.enableVoice()
  assert.equal(media.playCalls, 2)
  assert.equal(media.currentTime, 0)
  assert.equal(c.snapshot().cueIndex, 0)
  c.destroy()
})

test('manual playback and priority mute each supersede a pending automatic attempt', () => {
  const manual = setup()
  manual.c.enableVoice()
  manual.c.attemptIntro()
  assert.equal(manual.media.playCalls, 1)
  manual.c.destroy()
  const priority = setup()
  priority.c.mute()
  priority.c.attemptIntro()
  assert.equal(priority.media.playCalls, 0)
  assert.equal(priority.c.snapshot().phase, 'silent')
  priority.c.destroy()
})
