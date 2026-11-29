import React from 'react';

// The pixel font draws & and % in ways that read as € and Z, so those
// two characters are set in the text font instead.
const PixelText = ({ children }) => {
  if (typeof children !== 'string') return children;
  return children.split(/([&%])/).map((part, i) =>
    part === '&' || part === '%' ? (
      // eslint-disable-next-line react/no-array-index-key
      <span key={i} className="glyph">
        {part}
      </span>
    ) : (
      part
    )
  );
};

export default PixelText;
