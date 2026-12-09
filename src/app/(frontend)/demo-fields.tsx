import React from 'react'

import type { DemoForm } from '@/lib/content/types'

export function DemoFields({
  bodyClassName,
  className,
  demo,
}: {
  bodyClassName: string
  className?: string
  demo: DemoForm
}) {
  return (
    <div className={`contact__form ${className ?? ''} ${bodyClassName}`}>
      <label className="contact__field">
        <img alt="" className="contact__mail" height={20} src="/mail.svg" width={20} />
        <input aria-label={demo.emailLabel} placeholder={demo.emailPlaceholder} type="email" />
      </label>
      <a className="contact__submit" href="/contact">
        {demo.buttonLabel}
      </a>
    </div>
  )
}
