import { useState } from "react";
import PropTypes from "prop-types";

const containerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "5px",
  margin: "0",
  fontFamily: "sans-serif",
};

const StarContainerStyling = {
  display: "flex",
  // gap: "4px",
};

StarRating.propTypes = {
  maxRating: PropTypes.number,
  color: PropTypes.string,
  size: PropTypes.number,
  messages: PropTypes.array,
  deaultRating: PropTypes.number,
  onSetRating: PropTypes.func,
};

export default function StarRating({
  maxRating =5,
  color = "#fcc419",
  size = 48,
  messages = [],
  deaultRating = 0,
  onSetRating,
}) {
  const [rating, setRating] = useState(deaultRating);
  const [tempRating, setTmepRating] = useState(0);

  function handleRating(rating) {
    setRating(rating);
    if (!onSetRating) return;
    onSetRating(rating);
  }

  const textStyling = {
    lineHeight: "1",
    margin: "0",
    color: color,
    fontSize: `${size / 1.5}px`,
  };

  return (
    <div style={containerStyle}>
      <div style={StarContainerStyling}>
        {Array.from({ length: maxRating }, (_, i) => (
          <Star
            onRate={() => handleRating(i + 1)}
            onHoverIn={() => setTmepRating(i + 1)}
            onHoverOut={() => setTmepRating(0)}
            full={tempRating ? tempRating >= i + 1 : rating >= i + 1}
            color={color}
            size={size}
            key={i}
          />
        ))}
      </div>
      <p style={textStyling}>
        {messages.length === maxRating
          ? messages[tempRating ? tempRating - 1 : rating - 1]
          : tempRating || rating}
      </p>
    </div>
  );
}

function Star({ onRate, onHoverIn, onHoverOut, full, color, size }) {
  const StarStyling = {
    width: `${size}px`,
    height: `${size}px`,
    display: "block",
    cursor: "pointer",
  };

  return (
    <span
      style={StarStyling}
      onClick={onRate}
      onMouseEnter={onHoverIn}
      onMouseLeave={onHoverOut}
    >
      {full ? <FilledStar color={color} /> : <EmptyStar color={color} />}
    </span>
  );
}

function FilledStar({ color }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill={`${color}`}
      stroke={`${color}`}
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function EmptyStar({ color }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke={`${color}`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="{2}"
        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
      />
    </svg>
  );
}








// expanded Text
// export default function Expander() {
//   return (
//     <div className="layout">
//       <TextExpander className={"box2"}>
//         Space travel is the ultimate adventure! Imagine soaring past the stars
//         and exploring new worlds. It's the stuff of dreams and science fiction,
//         but believe it or not, space travel is a real thing. Humans and robots
//         are constantly venturing out into the cosmos to uncover its secrets and
//         push the boundaries of what's possible.
//       </TextExpander>

//       <TextExpander
//         collapsNumWords={20}
//         expandButtonText="show text"
//         collapsedButtonText="show less"
//         buttonColor="blue"
//       >
//         Space travel requires some seriously amazing technology and
//         collaboration between countries, private companies, and international
//         space organizations. And while it's not always easy (or cheap), the
//         results are out of this world. Think about the first time humans stepped
//         foot on the moon or when rovers were sent to roam around on Mars.
//       </TextExpander>

//       <TextExpander expanded={true} className={"box"}>
//         Space missions have given us incredible insights into our universe and
//         have inspired future generations to keep reaching for the stars. Space
//         travel is a pretty cool thing to think about. Who knows what we'll
//         discover next!
//       </TextExpander>
//     </div>
//   );
// }

// function TextExpander({
//   children,
//   collapsNumWords = 10,
//   expandButtonText = "show more",
//   collapsedButtonText = "show less",
//   buttonColor = "#ff6622",
//   expanded = false,
//   className,
// }) {
//   const [isExpanded, setIsExpanded] = useState(expanded);
//   const diplayText = isExpanded
//     ? children.split(" ").slice(0, collapsNumWords).join(" ") + "..."
//     : children;
//   return (
//     <div className={className}>
//       <span>{diplayText}</span>
//       <button className={`btn`} style={{color: buttonColor}} onClick={() => setIsExpanded((exp) => !exp)}>
//         {isExpanded ? expandButtonText : collapsedButtonText}
//       </button>
//     </div>
//   );
// }
