import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Valid email is required.' }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    // ── Supabase insert ──────────────────────────────────────────
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { createServiceClient } = await import('@/lib/supabase')
      const supabase = createServiceClient()

      const { error: dbError } = await supabase
        .from('newsletter_subscribers')
        .insert({ email: email.toLowerCase(), source: 'homepage' })

      if (dbError) {
        if (dbError.code === '23505') {
          // Duplicate — already subscribed, not an error from the user's perspective
          return NextResponse.json({ ok: true, message: 'Already subscribed.' })
        }
        console.error('Supabase insert error:', dbError)
        return NextResponse.json({ error: 'Could not save your email. Please try again.' }, { status: 500 })
      }
    }

    // ── Resend welcome email ─────────────────────────────────────
    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import('resend')
      const resend = new Resend(process.env.RESEND_API_KEY)

      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'hello@vancityadventure.ca',
        to: email,
        subject: "You're in. Let's go somewhere.",
        text: `Hey, welcome to the Vancity Adventure crew.

You have just joined a community of people who would rather be on a trail than on a couch. Good call.

Here is what to expect from us:
- Trail reports and route tips
- Gear we actually use (and what broke)
- Early access to new videos before they go public
- The occasional giveaway

If you want to support the channel and get even more behind-the-scenes content, check out our Patreon: patreon.com/vancityadventure

See you out there,
Daryl, Cayden, and Tosha`,
      })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Subscribe route error:', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
