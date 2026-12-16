import type { ReactNode } from 'react'

export const crewBios: Record<string, ReactNode> = {
  Daryl: (
    <>
      <p>
        Daryl grew up on a small farm outside Vancouver. He spent two decades in construction, put on concerts, and ran a modeling agency.
      </p>
      <p>
        Long before he picked up a camera, Daryl knew the backroads of British Columbia. On April 3, 2020, he and his son Cayden set out for a place Daryl had never been. Daryl tells the story <a className="text-brand-orange underline underline-offset-4" href="/about#how-it-started">in his own words</a>.
      </p>
    </>
  ),
  Cayden: (
    <>
      <p>
        Born in 2012, Cayden has been part of Vancity Adventure since the beginning. He runs the camera, contributes to editing, writes, draws, and recently earned his black belt in Taekwondo.
      </p>
      <p>
        He is also, by every account, the more photogenic member of the crew.
      </p>
      <p>
        Cayden is growing up on trails, highways, and open water, learning that the world is larger than any screen. Follow along as he builds his own adventure story alongside his dad.
      </p>
    </>
  ),
  Tosha: (
    <>
      <p>
        I am a pug with a very large personality in a very small body. I like treats, long walks, strangers who pet me without asking, and any vehicle that is going somewhere interesting.
        <br /><br />
                I do not like rain, but I tolerate it because that is where the good trails are.
              </p>
    </>
  ),
}
