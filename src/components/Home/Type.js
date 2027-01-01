import React from "react";
import Typewriter from "typewriter-effect";
import { PROFILE } from "../../data/portfolioData";

function Type() {
  return (
    <Typewriter
      options={{
        strings: PROFILE.roles,
        autoStart: true,
        loop: true,
        deleteSpeed: 38,
        delay: 65,
      }}
    />
  );
}

export default Type;
