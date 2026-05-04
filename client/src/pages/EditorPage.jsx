import { useParams } from 'react-router-dom';
import WriteEZEditor from '../components/editor/WriteEZEditor';

const EditorPage = () => {
  const { id } = useParams();
  
  // In a real app, fetch document by ID here
  // const { document, loading } = useDocument(id);

  return (
    <div className="h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8">
      <div className="h-full">
        <WriteEZEditor 
          documentId={id || 'new'} 
          initialTitle={id ? 'Existing Document' : 'Untitled Document'}
        />
      </div>
    </div>
  );
};

export default EditorPage;
