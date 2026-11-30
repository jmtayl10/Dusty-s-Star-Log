import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';
import StatusMessage from '../components/StatusMessage';
import { friendlyError } from '../utils/firebaseErrors';

/* The parent to StagePage, StarLogPage and StarDetailPage.
 Uses Firbase to access the database and retrieve a snapshot 
 of the data for each category. 
*/
export default function StarLogLayout() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDocs(collection(db, 'starLog'))
      .then((snapshot) => {
        const data = snapshot.docs.map((d) => d.data());
        data.sort((a, b) => a.order - b.order);
        setCategories(data);
      })
      .catch((err) => setError('Sorry, the star log could not be loaded: ' + friendlyError(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="star-log-page">
      <NavBar />
      <main id="mainID">
        {loading && <Spinner label="Loading the star log…" />}
        <StatusMessage type="error" text={error} />
        {!loading && !error && <Outlet context={categories} />}
      </main>
      <Footer />
    </div>
  );
}