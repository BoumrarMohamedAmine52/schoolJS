function InputError({ error }) {
  return (
    <span className="err" role="alert">
      <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
      </svg>
      {error}
    </span>
  );
}

export default InputError;
