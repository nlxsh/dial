<div align="center">

<img src="assets/banner.png" alt="Dial, a quiet focus timer for students" width="100%">

<br>

**[Open Dial](https://nlxsh.github.io/dial/)** &nbsp;·&nbsp; Works in any modern browser &nbsp;·&nbsp; Installable on phone and PC

</div>

<br>

## What is Dial?

Dial is a small study timer that lives in your browser. You press start, you study, and it quietly keeps count of how much time you put in each day and each week.

I made it because most timer apps either do too little (just a clock) or too much (accounts, ads, streak pressure, settings for everything). Dial sits in the middle. It has the few things I actually use while studying, and nothing else.

There is no sign-up and no server. Everything stays on your own device.

<br>

## Screenshots

<div align="center">
<img src="assets/showcase-light.png" alt="Dial in light theme" width="100%">
<br><br>
<img src="assets/showcase-dark.png" alt="Dial in dark theme" width="100%">
</div>

<br>

## Features

### Timer

- **Stopwatch** for open-ended sessions. Start it when you sit down, stop it when you are done.
- **Countdown** for fixed sessions. Type your own hours and minutes, or use a preset: 15, 25, 45, 60 or 90 minutes.
- **Today** shows how much you have studied so far, so you can see your day at a glance.
- **Weekly chart** under the timer shows each day as a bar. Use the arrows to go back to earlier weeks.
- Your running timer is saved, so closing the tab by accident will not wipe your session.

### Board

- A weekly summary that compares this week with the last one, including how many minutes ahead or behind you are.
- A progress bar that fills as the week goes on.
- A full history grouped by month and week, so you can look back over several months.

### Focus sounds

Six background sounds, all generated right in the browser. No audio files are downloaded.

| Sound | Best for |
| --- | --- |
| White noise | Masking distractions |
| Brown noise | A deep, low hum |
| Gamma 40 Hz | Deep study |
| Beta 16 Hz | Active focus |
| Alpha 10 Hz | Revision |
| Theta 6 Hz | Calm recall |

The Gamma, Beta, Alpha and Theta options are binaural beats. They work by playing slightly different tones in your left and right ear, so **use stereo headphones** for them. A volume slider is on the same screen.

### Reminders

Long sessions make it easy to forget to move. Dial can play a short sound at an interval you choose.

- Pick a sound: Bell, Chime, Beep, Alarm or Buzzer.
- Choose how often it repeats, in hours and minutes.
- Choose how long it plays, from 1 to 30 seconds.
- Turn it off with one switch if you do not want it.

### Target planner

A planner for your study goals, drawn as a clean poster you can keep or share.

- **Set it up once.** Enter a heading (for example "Target - 1st Paper"), a phase, and a start date. The date can be today's date automatically, or any custom date.
- **Add your subjects.** For each one, write the chapter and how many lectures it has. You can add or remove subjects whenever you like.
- **Generate.** Dial draws the plan as an image: a table with a numbered box for every lecture, plus a summary of chapters done, lectures done and overall progress.
- **Tick as you go.** Tap a lecture box to mark it done, tap again to undo. On small screens the first tap zooms in so you do not hit the wrong box.
- **Completed chapters.** When every lecture in a chapter is ticked, the chapter moves to a Completed list underneath. You can reopen it if you ticked by mistake.
- **Save the image.** One tap downloads the poster as a PNG.
- **Follows your theme.** The poster switches between light and dark along with the app.

### Everything else

- **Light and dark theme.** It follows your device by default, and you can switch manually.
- **Keep screen on.** One tap stops your phone from sleeping while you study.
- **Works offline.** After the first visit, Dial opens even without internet.
- **Installable.** Add it to your home screen on Android, or install it from the address bar on desktop Chrome and Edge.
- **Private by design.** Your data is stored only in your browser and never leaves your device.

### Your data

The Settings page keeps you in control of what is saved.

- **Storage overview** shows how many days you have studied, your total time, your **average time per day**, and how much space the data uses. The average only counts days you actually studied, so days off do not pull it down.
- **Keep today only** erases every earlier day and keeps today's time. It is handy when you want a fresh start without losing what you did today. It asks for a second tap to confirm.
- **Delete data** erases everything, including today and your target plan, in case you want to start completely clean.

<br>

## Install it

**On Android (Chrome)**
Open the link, tap the menu (⋮), then choose **Install app**.

**On PC or laptop (Chrome / Edge)**
Open the link and click the install icon at the right end of the address bar. If you do not see it, open the browser menu and look for **Install Dial**.

**On iPhone (Safari)**
Tap Share, then **Add to Home Screen**.

<br>

## Run it yourself

Dial is a single HTML page with no build step and no dependencies.

```bash
git clone https://github.com/nlxsh/dial.git
cd dial
```

Browsers only allow installing and offline mode over HTTPS or localhost, so serve the folder instead of double-clicking the file:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

<br>

## Project files

```
dial/
├── index.html              the whole app
├── manifest.webmanifest    install details and icons
├── sw.js                   offline support
├── icon-192.png
├── icon-512.png
├── icon-maskable-512.png
├── apple-touch-icon.png
├── img/                    intro and sticky-note artwork
└── assets/                 images used in this README
```

If you change the app, bump the cache name in `sw.js` (for example `dial-v1` to `dial-v2`) so returning visitors get the new version.

<br>

## Developer

<table>
  <tr>
    <td><b>Name</b></td>
    <td>BadHon</td>
  </tr>
  <tr>
    <td><b>Occupation</b></td>
    <td>Student</td>
  </tr>
  <tr>
    <td><b>Developer type</b></td>
    <td>Vibe developer, building with AI</td>
  </tr>
</table>

Dial was designed around my own study routine and built with the help of AI tools. I decide what the app should do and how it should feel, and I test it on my own phone and laptop. If something is broken or could be better, please open an issue.

<br>

<div align="center">

Made for anyone who just wants to sit down and study.

</div>
