import PropTypes from "prop-types";

interface LoadingSpinnerProps {
  message?: string;
}

function LoadingSpinner({ message = "Loading students..." }: LoadingSpinnerProps) {
  return (
    <div className="spinner-wrapper">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}

LoadingSpinner.propTypes = {
  message: PropTypes.string,
};

export default LoadingSpinner;