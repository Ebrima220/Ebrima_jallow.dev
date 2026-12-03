const socials = [
  { icon: 'fa-brands fa-facebook-f', href: 'https://www.facebook.com/ebrimasorry.jallow.7?mibextid=wwXIfr' },
  { icon: 'fa-brands fa-instagram', href: 'https://www.instagram.com/_.ebrima_jallow?igsh=NzJndHo0N3JjN2Vr&utm_source=qr' },
  { icon: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/ebrima-jallow-8b8449294?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
  { icon: 'fa-brands fa-x-twitter', href: 'https://x.com/ebrima__jallow?s=11&t=wCgafdgG7QTUc4EZrASYXQ' },
  { icon: 'fa-brands fa-whatsapp', href: 'https://wa.me/2202262364' },
]

const contactInfo = [
  { icon: 'fa-solid fa-envelope', text: 'jallowe148@gmail.com' },
  { icon: 'fa-solid fa-phone', text: '+2203488141' },
  { icon: 'fa-solid fa-location-dot', text: 'Brikama, The Gambia' },
]

export default function Contact() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-zinc-900 text-white py-16 dark:bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-12">

          {/* Get In Touch */}
          <div>
            <h2 className="text-3xl font-semibold mb-3">Get In Touch</h2>
            <p className="text-zinc-400 mb-8 text-sm leading-relaxed">
              Have a project in mind or just want to say hi?<br />
              I'm always open to new opportunities and collaborations.
            </p>
            <div className="flex gap-4">
              {socials.map(({ icon, href }) => (
                <a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-zinc-700 text-zinc-400 hover:border-teal-500 hover:text-teal-400 transition-all"
                >
                  <i className={icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h2 className="text-3xl font-semibold mb-3">Connect</h2>
            <p className="text-zinc-400 mb-8 text-sm leading-relaxed">
              Reach out through any of these channels and I'll get back to you as soon as possible.
            </p>
            <div className="space-y-3 text-sm text-zinc-400">
              {contactInfo.map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full border border-zinc-700 text-zinc-400 shrink-0">
                    <i className={`${icon} text-xs`}></i>
                  </div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-zinc-800 pt-8 flex justify-center text-xs text-zinc-500">
          <p>© 2025 Ebrima Jallow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
