import './Image.css'

type ImageProps = {
    link: string;
}

function MyImage({link}:ImageProps) {

  return (
    <>
    <img src="/3.jpg" alt="Image" />
    </>
  )
}

export default MyImage
