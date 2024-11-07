import {FaStar} from "react-icons/fa";


interface Props{
  rating: number,
  size?: number
}

export default function StarsReview({rating, size}: Props) {

 return (
  <div className="flex gap-1">
    {Array.from({length: 5}).map((_, index) =>
      <FaStar size={size || 14} key={index} color={index < rating ? "#FFC700" : "#D4D4D4"}/>
    )}
  </div>
 );
};