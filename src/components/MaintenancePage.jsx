import { useServerStatus } from '../context/ServerStatusContext';
import './MaintenancePage.css';

export default function MaintenancePage() {
  const { isChecking, checkConnection } = useServerStatus();

  return (
    <div className="simple-maintenance-container">
      <div className="simple-maintenance-card">
        <div className="simple-maintenance-icon">🔧</div>
        <h1 className="simple-maintenance-title">Технические работы</h1>
        <p className="simple-maintenance-text">
          Сервер временно недоступен. Ведутся технические работы.
          Пожалуйста, попробуйте позже или нажмите кнопку ниже.
        </p>
        <button
          className="simple-maintenance-btn"
          onClick={() => checkConnection()}
          disabled={isChecking}
          type="button"
        >
          {isChecking ? 'Проверка...' : 'Повторить попытку'}
        </button>
      </div>
    </div>
  );
}
