import { useEffect, useState } from 'react'

const MODAL_DELAY = 60000 // 1 хвилина

const fieldStyle =
  'mt-1 block w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-600 dark:bg-slate-900'

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), MODAL_DELAY)
    // Прибираємо таймер, якщо компонент зникне раніше
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="max-h-full w-full max-w-md overflow-y-auto rounded-xl bg-white p-6 shadow-xl dark:bg-slate-800"
          >
            <h2 id="modal-title" className="mb-4 text-xl font-semibold">
              Зворотний зв'язок
            </h2>
            <form
              action="https://formspree.io/f/moewwovr"
              method="POST"
              className="space-y-3"
            >
              <label className="block">
                Ім'я
                <input type="text" name="name" required className={fieldStyle} />
              </label>
              <label className="block">
                Email
                <input type="email" name="email" required className={fieldStyle} />
              </label>
              <label className="block">
                Номер телефону
                <input type="tel" name="phone" required className={fieldStyle} />
              </label>
              <label className="block">
                Повідомлення
                <textarea name="message" rows="4" required className={fieldStyle} />
              </label>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
                >
                  Надіслати
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer rounded-full border border-slate-300 px-5 py-2 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700"
                >
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default ContactForm
