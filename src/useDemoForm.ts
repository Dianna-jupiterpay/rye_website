/* Owns: .feature-card (Home, Features overview, Related features). */

.feature-card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.feature-card:hover {
  color: var(--text-primary);
  border-color: var(--border-control);
  box-shadow: 0 2px 8px rgba(0, 44, 101, 0.08);
}

.feature-card--photo { flex: 1 1 240px; }
.feature-card--icon { flex: 1 1 250px; }
.feature-card--simple { flex: 1 1 260px; }

.feature-card__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 22px;
}

.feature-card--photo .feature-card__body {
  padding: 20px;
}

.feature-card__icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--rocks-100);
}

.feature-card__title {
  font-size: 19px;
}

.feature-card--photo .feature-card__title {
  font-size: 20px;
}

.feature-card--simple .feature-card__title {
  font-size: 18px;
}

.feature-card__line {
  font-size: 15px;
  line-height: 1.5;
  color: var(--text-secondary);
}

.feature-card__more {
  font-size: 15px;
  font-weight: 600;
}

.feature-card--simple .feature-card__more {
  font-weight: 400;
  color: var(--text-secondary);
}
