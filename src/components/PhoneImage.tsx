type PhoneImageProps = {
  src: string
  caption: string
}

function PhoneImage({ src, caption }: PhoneImageProps) {
  return (
    <figure className="phone-picture">
      <img src={src} alt={caption} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default PhoneImage