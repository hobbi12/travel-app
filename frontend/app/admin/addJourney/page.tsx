"use client";

import { useReducer, FormEvent, ChangeEvent, useState, useEffect } from "react";

interface JourneyFormState {
  fromCountry: string;
  toCountry: string;
  date: string;
  time: string;
  totalSeats: number;
  price: number;
  description: string;
}

type Action = 
  | { type: 'input'; field: keyof JourneyFormState; value: string | number };

const initialState: JourneyFormState = {
  fromCountry: "",
  toCountry: "",
  date: "",
  time: "",
  totalSeats: 0,
  price: 0,
  description: ""
};

const reducer = (state: JourneyFormState, action: Action): JourneyFormState => {
  switch (action.type) {
    case 'input':
      return { ...state, [action.field]: action.value };
    default:
      return state;
  }
};

export default function AddJourney() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // جلب التوكن من الكوكي
  useEffect(() => {
    const getTokenFromCookie = () => {
      const cookies = document.cookie.split(';');
      const tokenCookie = cookies.find(c => c.trim().startsWith('token='));
      if (tokenCookie) {
        return tokenCookie.split('=')[1];
      }
      return null;
    };

    const storedToken = getTokenFromCookie();
    setToken(storedToken);
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    const parsedValue = (name === 'totalSeats' || name === 'price') 
      ? Number(value) || 0 
      : value;

    dispatch({
      type: 'input',
      field: name as keyof JourneyFormState,
      value: parsedValue
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!token) {
      setMessage({ type: 'error', text: "يرجى تسجيل الدخول أولاً" });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch('http://localhost:8000/api/createNewJourney', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(state),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage({ type: 'success', text: "تم إضافة الرحلة بنجاح!" });
        
        // تصفير الحقول بعد النجاح
        dispatch({ type: 'input', field: 'fromCountry', value: '' });
        dispatch({ type: 'input', field: 'toCountry', value: '' });
        dispatch({ type: 'input', field: 'date', value: '' });
        dispatch({ type: 'input', field: 'time', value: '' });
        dispatch({ type: 'input', field: 'totalSeats', value: 0 });
        dispatch({ type: 'input', field: 'price', value: 0 });
        dispatch({ type: 'input', field: 'description', value: '' });
      } else {
        setMessage({ type: 'error', text: data.message || "فشل في إضافة الرحلة" });
      }
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: "حدث خطأ أثناء الاتصال بالخادم" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-lg mt-10">
      <h2 className="text-3xl font-bold text-teal-700 mb-8 text-center">إضافة رحلة جديدة</h2>

      {/* رسالة النجاح أو الخطأ */}
      {message && (
        <div className={`mb-6 p-4 rounded-xl text-center font-medium ${
          message.type === 'success' 
            ? 'bg-green-100 text-green-700 border border-green-300' 
            : 'bg-red-100 text-red-700 border border-red-300'
        }`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1">من (البلد)</label>
          <input
            type="text"
            name="fromCountry"
            value={state.fromCountry}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
            placeholder="مثال: Lebanon"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">إلى (البلد)</label>
          <input
            type="text"
            name="toCountry"
            value={state.toCountry}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
            placeholder="مثال: Syria"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-medium mb-1">التاريخ</label>
            <input
              type="date"
              name="date"
              value={state.date}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">الوقت</label>
            <input
              type="time"
              name="time"
              value={state.time}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-medium mb-1">عدد المقاعد</label>
            <input
              type="number"
              name="totalSeats"
              value={state.totalSeats}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
              min="1"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">السعر ($)</label>
            <input
              type="number"
              name="price"
              value={state.price}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
              min="0"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">الوصف</label>
          <textarea
            name="description"
            value={state.description}
            onChange={(e) => dispatch({ type: 'input', field: 'description', value: e.target.value })}
            className="w-full px-4 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none h-24 resize-y"
            placeholder="وصف الرحلة..."
          />
        </div>

        <button
          type="submit"
          disabled={loading || !token}
          className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-xl transition shadow-md flex items-center justify-center"
        >
          {loading ? "جاري الإضافة..." : "إضافة الرحلة"}
        </button>
      </form>

      {!token && (
        <p className="text-red-600 text-center mt-6">
          يرجى تسجيل الدخول أولاً لإضافة رحلة جديدة
        </p>
      )}
    </div>
  );
}