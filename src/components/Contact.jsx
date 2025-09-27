import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div>
      <h2>Це контактна сторінка</h2>
      <p>Напишіть нам: contact@example.com</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Повідомлення:
            <br />
            <textarea required rows="4" cols="40" />
          </label>
        </div>
        <br />
        <button type="submit">Відправити і повернутись на головну</button>
      </form>
    </div>
  );
};

export default Contact;
