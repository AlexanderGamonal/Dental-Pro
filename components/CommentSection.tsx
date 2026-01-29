
import React, { useState, useEffect } from 'react';
import { Comment } from '../types';
import { analyzeSentiment } from '../services/geminiService';

const initialComments: Comment[] = [
  { id: '1', author: 'Lucía Méndez', text: 'La atención fue increíble, no sentí nada de dolor durante mi endodoncia.', date: 'hace 2 días', rating: 5 },
  { id: '2', author: 'Carlos Ruiz', text: 'Excelente tecnología. Me explicaron todo el proceso con cámaras intraorales.', date: 'hace 1 semana', rating: 5 },
];

const CommentSection: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const [userName, setUserName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment || !userName) return;

    setIsSubmitting(true);
    const feedback = await analyzeSentiment(newComment);
    
    const commentObj: Comment = {
      id: Date.now().toString(),
      author: userName,
      text: newComment,
      date: 'Ahora mismo',
      rating: 5,
    };

    setComments([commentObj, ...comments]);
    setNewComment('');
    setUserName('');
    setAiFeedback(feedback);
    setIsSubmitting(false);
    
    setTimeout(() => setAiFeedback(null), 10000);
  };

  return (
    <section id="comentarios" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Comunidad DentalPro</h2>
          <p className="text-gray-600">Lo que nuestros pacientes dicen de nosotros.</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg mb-10">
          <h3 className="text-lg font-bold mb-4">Deja tu comentario</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            <textarea
              placeholder="Comparte tu experiencia..."
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[100px]"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-gray-400 transition"
            >
              {isSubmitting ? 'Analizando...' : 'Publicar Comentario'}
            </button>
          </form>
          {aiFeedback && (
            <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl animate-bounce">
              <p className="text-blue-800 text-sm font-medium">✨ Respuesta de la Clínica (AI):</p>
              <p className="text-blue-600 italic">"{aiFeedback}"</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
              <img src={`https://picsum.photos/seed/${comment.id}/100/100`} className="w-12 h-12 rounded-full" alt={comment.author} />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-gray-900">{comment.author}</h4>
                  <span className="text-xs text-gray-400">{comment.date}</span>
                </div>
                <div className="flex text-yellow-400 mb-2">
                  {'★'.repeat(comment.rating)}{'☆'.repeat(5 - comment.rating)}
                </div>
                <p className="text-gray-600 leading-relaxed">{comment.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommentSection;
