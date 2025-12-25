import React from 'react';
import "./Tag.css";

const Tag = ({ tagname, selectTag, selected }) => {
  const tagstyle = {
    HTML: { backgroundColor: "#fda821" },
    CSS: { backgroundColor: "#15d4c8" },
    JS: { backgroundColor: "#ffd12c" },
    React: { backgroundColor: "#4cdafc" },
    default: { backgroundColor: "#f9f9f9" },
  };

  return (
    <button
      type="button"
      style={selected ? tagstyle[tagname] : tagstyle.default}
      className="tag"
      onClick={() => selectTag && selectTag(tagname)}
    >
      {tagname}
    </button>
  );
};

export default Tag;
