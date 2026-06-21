export const Loader = ({ text = 'Loading...' }) => (
  <div className="loader">
    <div className="loader-spinner" />
    <p>{text}</p>
  </div>
);
