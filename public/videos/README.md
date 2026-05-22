# Hero Video

Drop the looping hero reel here:

| Filename          | Used On           | Specs                                          |
|-------------------|-------------------|------------------------------------------------|
| hero-reel.mp4     | Homepage hero     | Max 8MB, 15 seconds, 1080p, H.264, no audio    |

After adding the file, uncomment the <video> element in:
  components/home/HeroSection.tsx  (lines 20-27)

And remove or comment out the gradient placeholder div below it.

Tips for the hero video:
- Keep it under 8MB for fast load
- Compress with HandBrake or ffmpeg: ffmpeg -i input.mp4 -vcodec h264 -b:v 2000k -an hero-reel.mp4
- The video is muted and loops seamlessly — trim to a clean loop point
- Landscape footage works best (16:9)
