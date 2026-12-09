import React from 'react'

export function Emphasis({ text, className }: { text: string; className: string }) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <span className={className} key={index}>
          {part.slice(1, -1)}
        </span>
      )
    }

    return <React.Fragment key={index}>{part}</React.Fragment>
  })
}
