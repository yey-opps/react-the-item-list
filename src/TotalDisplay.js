import React from 'react'

export const TotalDisplay = ({ items }) => {
  let total = 0 ;

  for (const it of items){
    total += it.quantity ;
  }

  return (
    <>
        <h3>Total : {total}</h3>
    </>
  )
}
