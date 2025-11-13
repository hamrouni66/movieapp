import { Rate } from 'antd';

const desc = ['terrible', 'bad', 'normal', 'good', 'wonderful'];

const Rating = ({ searchRate = 0, setsearchRate, rate = 0, isRating = false }) => {
  if (isRating) {
    return <Rate value={rate} disabled />;
  }

  return (
    <Rate
      tooltips={desc}
      onChange={(value) => setsearchRate?.(value)}
      value={searchRate}
    />
  );
};

export default Rating;