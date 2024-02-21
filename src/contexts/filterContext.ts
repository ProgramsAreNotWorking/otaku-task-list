import { createContext, useState } from "react";
import { filter } from "../customTypes/filter";

const Filter = createContext<[filter, React.Dispatch<React.SetStateAction<filter>>]>(["All", () => {}])

  export {Filter};

  