import { createContext, useState } from "react";
import { filter } from "../customTypes/filter";

const FilterContext = createContext<[filter, React.Dispatch<React.SetStateAction<filter>>]>(["All", () => {}])

  export {FilterContext};

  