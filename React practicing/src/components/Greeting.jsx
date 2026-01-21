import React from "react";

const Greeting = () => {
  const name = "kawedo marvellous";
  let year = new Date().getFullYear();
  console.log(year)

  return (
    <div>
      Welcome {name}, you're currently using javascript in {year}
    </div>
  );
};

export default Greeting;
