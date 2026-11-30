import { CASES } from '@claro/shared';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../../../docs/assets/claro-logo.png';

/** Prototype index: links to the fictional sample cases and the clinic view. */
export function Home() {
  useEffect(() => {
    document.documentElement.lang = 'en';
    document.title = 'Claro prototype';
  }, []);
  return (
    <main id="main" className="patient-main">
      <img className="brand__logo brand__logo--large" src={logo} alt="Claro" width={976} height={441} />
      <h1 className="page-title">Claro prototype</h1>
      <p className="support">Fictional sample discharge cases for testing. Not medical advice.</p>
      <ul className="stack home-list">
        {CASES.map((c) => (
          <li key={c.id}>
            <Link className="text-link" to={`/p/${c.id}`}>
              Patient view: {c.title.en}
            </Link>
          </li>
        ))}
        <li>
          <Link className="text-link" to="/clinic">
            Clinic view: patient flags
          </Link>
        </li>
      </ul>
    </main>
  );
}
