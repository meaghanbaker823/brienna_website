import { useState } from 'react';
import PropTypes from 'prop-types'; // 1. Import the PropTypes library
import ImageList from './ImageList';
import { motion } from 'motion/react';

export default function OnStagePost({
  name,
  role,
  title_img,
  hidden_text,
  imgs,
  link,
  link_name,
  start_date,
  end_date,
}) {
  const [hidden, setHidden] = useState('hidden');

  const showButtonId = `hidden-${name}-b`;
  const hiddenClassId = `hidden-${name}-c`;
  const hideButtonId = `hidden-${name}-a`;

  const itemVariants = {
    hidden: { opacity: 0, y: -15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.5, ease: 'easeIn' },
    },
  };

  if (hidden === 'show') {
    return (
      <motion.div className="entire_stage_post" variants={itemVariants}>
        <div className="stage_post">
          <div className="stage_text">
            <h1>{name}</h1>
            <h4>Played: {role}</h4>
          </div>
          <img alt={`A photo of the production of ${name}`} src={`/images/${title_img}`} />
        </div>
        <div className="hidden" id={hiddenClassId}>
          <h6 className="hidden-text">
            {start_date} - {end_date}
          </h6>
          <p className="hidden-text">{hidden_text}</p>
          <ImageList className="hidden-imgs" imgs={imgs} />
          {link && link_name && <a href={link}>{link_name}</a>}
          <a
            href={`#${showButtonId}`}
            id={hideButtonId}
            type="button"
            onClick={() => setHidden('hide')}
          >
            View less
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div className="entire_stage_post" variants={itemVariants}>
      <div className="stage_post">
        <div className="stage_text">
          <h1>{name}</h1>
          <h4>Played: {role}</h4>
          <button id={showButtonId} type="button" onClick={() => setHidden('show')}>
            View more
          </button>
        </div>
        <img alt={`A photo of the production of ${name}`} src={`/images/${title_img}`} />
      </div>
    </motion.div>
  );
}

// 2. Define the expected types for each prop
OnStagePost.propTypes = {
  name: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  title_img: PropTypes.string.isRequired,
  hidden_text: PropTypes.string.isRequired,
  imgs: PropTypes.arrayOf(PropTypes.string).isRequired,
  link: PropTypes.string,
  link_name: PropTypes.string,
  start_date: PropTypes.string.isRequired,
  end_date: PropTypes.string.isRequired,
};
