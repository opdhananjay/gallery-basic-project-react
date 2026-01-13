import React from "react";

const Card = (props) => {
   return props.elem.map((obj)=>(
               <img
                  key={obj.id}
                  src={obj.download_url}
                  alt='images'
                  className='h-32 w-32 rounded object-cover'
               />
    ));
}

export default Card;