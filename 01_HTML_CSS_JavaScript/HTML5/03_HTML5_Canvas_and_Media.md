# FAANG Level HTML5 Mastery: Canvas and Media Elements

## ভূমিকা (Introduction)
আধুনিক ওয়েব অ্যাপ্লিকেশনে ইন্টারঅ্যাক্টিভ গ্রাফিক্স, ভিডিও এবং অডিওর গুরুত্ব অপরিসীম। FAANG কোম্পানিগুলোতে যখন আপনি কোনো ড্যাশবোর্ড (যেমন Google Analytics) বা ভিডিও স্ট্রিমিং প্ল্যাটফর্ম (যেমন Netflix) নিয়ে কাজ করবেন, তখন **HTML5 Canvas** এবং **Media API** এর গভীর জ্ঞান থাকা জরুরি।

## ১. HTML5 Canvas API
Canvas হলো একটি HTML এলিমেন্ট যার মাধ্যমে JavaScript ব্যবহার করে পেজে গ্রাফিক্স বা অ্যানিমেশন ড্র করা যায়। এটি রাস্টার গ্রাফিক্সের জন্য ব্যবহৃত হয়।

### Basic Setup
```html
<canvas id="myCanvas" width="500" height="300" style="border:1px solid #000;">
  আপনার ব্রাউজার ক্যানভাস সাপোর্ট করে না।
</canvas>

<script>
  const canvas = document.getElementById('myCanvas');
  const ctx = canvas.getContext('2d'); // 2D কনটেক্সট সেট করা

  // একটি আয়তক্ষেত্র (Rectangle) আঁকা
  ctx.fillStyle = "#FF0000"; // লাল রঙ
  ctx.fillRect(20, 20, 150, 100); // (x, y, width, height)

  // একটি লাইন আঁকা
  ctx.moveTo(0, 0);
  ctx.lineTo(200, 100);
  ctx.stroke();
</script>
```

### Canvas Performance in FAANG Projects
বড় মাপের অ্যানিমেশন বা গেম তৈরির সময় ক্যানভাস পারফরম্যান্স অপ্টিমাইজ করতে হয়:
- **RequestAnimationFrame:** `setInterval` এর বদলে `window.requestAnimationFrame()` ব্যবহার করা।
- **Offscreen Canvas:** মেইন থ্রেডের বাইরে গ্রাফিক্স রেন্ডার করা।

## ২. HTML5 Video and Audio API
Netflix বা YouTube এর মতো প্ল্যাটফর্মগুলো HTML5 ভিডিও ট্যাগ ব্যবহার করে। কিন্তু তারা সাধারণত একটি কাস্টম ভিডিও প্লেয়ার তৈরি করে।

### Basic Video Tag
```html
<video width="640" height="360" controls poster="thumbnail.jpg">
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.ogg" type="video/ogg">
  আপনার ব্রাউজার ভিডিও সাপোর্ট করে না।
</video>
```

### Advanced Media Control via JavaScript
FAANG লেভেলে আমরা ভিডিও কন্ট্রোল করার জন্য JavaScript API ব্যবহার করি।

```javascript
const video = document.querySelector('video');

// প্লে/পজ ফাংশনালিটি
const togglePlay = () => {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
};

// ভলিউম কন্ট্রোল
video.volume = 0.5; // ৫০% ভলিউম

// প্লেব্যাক স্পিড (Netflix এর মত)
video.playbackRate = 1.5; // ১.৫ গুণ দ্রুত
```

## ৩. WebRTC (Real-Time Communication)
এটি একটি অ্যাডভান্সড টপিক যা HTML5 এর সাথে সম্পর্কিত। এটি ব্যবহার করে ব্রাউজারে ভিডিও কল বা চ্যাট করা যায় (যেমন Google Meet)।

```javascript
// ইউজারের ক্যামেরা এবং মাইক্রোফোন এক্সেস করা
navigator.mediaDevices.getUserMedia({ video: true, audio: true })
  .then(stream => {
    const videoElement = document.querySelector('video');
    videoElement.srcObject = stream;
  })
  .catch(error => {
    console.error('ক্যামেরা এক্সেস করা যায়নি:', error);
  });
```

## ৪. Media Queries (HTML5 Context)
যদিও মিডিয়া কোয়েরি সাধারণত CSS এ থাকে, কিন্তু HTML এ `picture` ট্যাগ ব্যবহার করে রেসপন্সিভ ইমেজ হ্যান্ডেল করা যায়।

```html
<picture>
  <source media="(min-width: 800px)" srcset="large-image.jpg">
  <source media="(min-width: 450px)" srcset="medium-image.jpg">
  <img src="small-image.jpg" alt="Responsive Sample">
</picture>
```
এটি ব্যান্ডউইথ সাশ্রয় করে কারণ ব্রাউজার স্ক্রিন সাইজ অনুযায়ী সঠিক ইমেজটি লোড করে।

## সারাংশ (Summary)
১. ডাইনামিক গ্রাফিক্সের জন্য **Canvas** ব্যবহার করুন।
২. ভিডিও এবং অডিও প্লেয়ার কাস্টমাইজ করতে **Media API** শিখুন।
৩. রিয়েল টাইম কমিউনিকেশনের জন্য **WebRTC** এর প্রাথমিক ধারণা রাখুন।
৪. ইমেজ অপ্টিমাইজেশনে **picture** ট্যাগ ব্যবহার করুন।

আমাদের HTML5 মডিউল এখানেই শেষ হলো। পরবর্তী মডিউলে আমরা **CSS3 Advanced Concepts** নিয়ে কাজ শুরু করবো।
