import './Card.css';
import { ReactNode } from 'react';
type CardProps = {
    h1text: string;
    text: string;
    bgcolor: string;
    children: ReactNode;
}

function Card({ h1text, text, children, bgcolor }: CardProps) {
  return (
    <div className="card" style={{ backgroundColor: bgcolor }}>
      <div className='container'><h1>{h1text}</h1>
      <p>{text}</p>
      <div className='buttonArt'><p>Детальнiше</p></div></div>
      <div className='art'>{children}</div>
      
    </div>
  );
}

export default Card
