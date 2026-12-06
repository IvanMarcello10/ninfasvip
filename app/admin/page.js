import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

// ... (dentro do componente)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, 'site', 'config');
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setConfig(docSnap.data());
        } else {
          // Se não existir no banco, usa a imagem do Imgur que você quer
          setConfig(prev => ({ ...prev, photo: 'https://i.imgur.com/ZFzXi1G.png' }));
        }
      } catch (error) {
        console.error("Erro ao buscar config", error);
        setConfig(prev => ({ ...prev, photo: 'https://i.imgur.com/ZFzXi1G.png' }));
      }
    };
    
    fetchData();
  }, []);
