export default function DirectionArrowSVG(props: DirectionArrowSVGProps) {
  let direction = "rotate(0)";
  props.expanded ? (direction = "rotate(180)") : (direction = "rotate(0)");

  return (
    <div className={props.className}>
      <svg
        viewBox="0 0 24 24"
        width="1.8rem"
        height="1.8rem"
        fill="none"
        className={props.className}
        xmlns="http://www.w3.org/2000/svg"
        transform={direction}
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <title>directional Arrow</title>
          <path
            d="M7 10L12 15L17 10"
            stroke="#70707099"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>{" "}
        </g>
      </svg>
    </div>

    
  );
}

interface DirectionArrowSVGProps {
  className: string;
  expanded?: boolean;
}

DirectionArrowSVG.defaultProps = {
  className: "",
};
