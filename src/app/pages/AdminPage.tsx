import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContent, MenuItem } from '@/app/context/ContentContext';
import { useAuth } from '@/app/context/AuthContext';
import { Plus, Trash2, Edit2, X, Save } from 'lucide-react';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

// Helper component to handle input updates cleanly
const AdminInput = ({ value, onSave, saving }: { value: string, onSave: (val: string) => Promise<void>, saving?: boolean }) => {
    const [localValue, setLocalValue] = useState(value);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    const handleSave = async () => {
      setIsSaving(true);
      try {
        await onSave(localValue);
      } finally {
        setIsSaving(false);
      }
    };

    return (
        <div className="flex gap-2">
            <input 
                type="text"
                value={localValue}
                onChange={(e) => setLocalValue(e.target.value)}
                className="flex-1 bg-[#222] border border-white/10 p-2 text-xs text-white/70 focus:text-white focus:border-[#c57637] outline-none transition-colors"
                placeholder="https://..."
            />
            <button 
                onClick={handleSave}
                disabled={localValue === value || isSaving}
                className="bg-[#c57637] hover:bg-[#b0652e] text-white px-3 py-1 text-xs disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-wider"
            >
                {isSaving ? '...' : 'Save'}
            </button>
        </div>
    );
};

// Menu Item Form Component
const MenuItemForm = ({ 
  item, 
  onSave, 
  onCancel 
}: { 
  item?: MenuItem, 
  onSave: (data: Omit<MenuItem, 'id'>) => Promise<void>, 
  onCancel: () => void 
}) => {
  const [formData, setFormData] = useState({
    name: item?.name || '',
    eng_name: item?.eng_name || '',
    price: item?.price || 0,
    image_url: item?.image_url || '',
    clip_path: item?.clip_path || 'none',
    border_radius: item?.border_radius || '0',
    display_order: item?.display_order || 0,
    is_active: item?.is_active ?? true,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(formData);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#222] p-6 rounded-sm space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">이름 (한글)</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="w-full bg-[#1a1a1a] border border-white/10 p-2 text-sm text-white focus:border-[#c57637] outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">영문 이름</label>
          <input
            type="text"
            value={formData.eng_name}
            onChange={(e) => setFormData(prev => ({ ...prev, eng_name: e.target.value }))}
            className="w-full bg-[#1a1a1a] border border-white/10 p-2 text-sm text-white focus:border-[#c57637] outline-none"
            required
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">가격 (원)</label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
            className="w-full bg-[#1a1a1a] border border-white/10 p-2 text-sm text-white focus:border-[#c57637] outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">순서</label>
          <input
            type="number"
            value={formData.display_order}
            onChange={(e) => setFormData(prev => ({ ...prev, display_order: Number(e.target.value) }))}
            className="w-full bg-[#1a1a1a] border border-white/10 p-2 text-sm text-white focus:border-[#c57637] outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">이미지 URL</label>
        <input
          type="url"
          value={formData.image_url}
          onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
          className="w-full bg-[#1a1a1a] border border-white/10 p-2 text-sm text-white focus:border-[#c57637] outline-none"
          required
        />
      </div>
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-400">
          <input
            type="checkbox"
            checked={formData.is_active}
            onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
            className="accent-[#c57637]"
          />
          활성화
        </label>
      </div>
      <div className="flex gap-2 pt-4">
        <button
          type="submit"
          disabled={saving}
          className="flex-1 bg-[#c57637] hover:bg-[#b0652e] text-white py-2 text-sm uppercase tracking-widest disabled:opacity-50"
        >
          {saving ? '저장 중...' : (item ? '수정' : '추가')}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-white/20 hover:bg-white/5 text-sm uppercase tracking-widest"
        >
          취소
        </button>
      </div>
    </form>
  );
};

export const AdminPage = () => {
  const navigate = useNavigate();
  const { heroImages, updateHeroImage, menuItems, createMenuItem, updateMenuItem, deleteMenuItem, loading } = useContent(); 
  const { isAuthenticated, signOut, loading: authLoading } = useAuth();
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, authLoading, navigate]);

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const handleCreateMenuItem = async (data: Omit<MenuItem, 'id'>) => {
    await createMenuItem(data);
    setShowMenuForm(false);
  };

  const handleUpdateMenuItem = async (data: Omit<MenuItem, 'id'>) => {
    if (editingItem) {
      await updateMenuItem(editingItem.id, data);
      setEditingItem(null);
    }
  };

  const handleDeleteMenuItem = async (id: string) => {
    if (confirm('정말 삭제하시겠습니까?')) {
      await deleteMenuItem(id);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-[#111] text-white flex items-center justify-center">
        <div className="text-[#c57637]">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111] text-white p-8 font-['Lato',_sans-serif]">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
          <h1 className={`${FONTS.serif} text-3xl text-[#c57637]`}>Admin Dashboard</h1>
          <div className="flex gap-4">
            <button 
                onClick={() => navigate('/')} 
                className="px-4 py-2 border border-white/20 hover:bg-white/5 hover:border-white/40 transition-colors text-sm uppercase tracking-widest"
            >
                View Site
            </button>
            <button 
                onClick={handleLogout} 
                className="px-4 py-2 bg-red-900/20 text-red-400 border border-red-900/30 hover:bg-red-900/40 transition-colors text-sm uppercase tracking-widest"
            >
                Logout
            </button>
          </div>
        </div>

        <div className="space-y-12">
            
          {/* Hero Section Images */}
          <section className="bg-[#1a1a1a] p-8 rounded-sm border border-white/5 shadow-2xl">
            <h2 className={`${FONTS.sans} text-xl uppercase tracking-widest mb-8 border-b border-white/10 pb-4 text-white/80`}>
                Hero Section Images
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {Object.entries(heroImages).map(([key, url]) => (
                    <div key={key} className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <h3 className="capitalize text-[#c57637] font-medium tracking-wide">{key} Section</h3>
                            <span className="text-[10px] text-gray-600 uppercase">Preview</span>
                        </div>
                        
                        <div className="aspect-[3/4] w-full bg-black relative overflow-hidden rounded-sm border border-white/10 group">
                            <img src={url} alt={key} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                        </div>
                        
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Image URL</label>
                             <AdminInput 
                                value={url} 
                                onSave={(newUrl) => updateHeroImage(key as 'about' | 'menu' | 'shop', newUrl)} 
                             />
                             <p className="text-[10px] text-gray-600 mt-2 italic">
                                Use Unsplash URL or any hosted image link.
                             </p>
                        </div>
                    </div>
                ))}
            </div>
          </section>

          {/* Menu Items Section */}
          <section className="bg-[#1a1a1a] p-8 rounded-sm border border-white/5 shadow-2xl">
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
              <h2 className={`${FONTS.sans} text-xl uppercase tracking-widest text-white/80`}>
                  Menu Items
              </h2>
              <button
                onClick={() => setShowMenuForm(true)}
                className="flex items-center gap-2 bg-[#c57637] hover:bg-[#b0652e] text-white px-4 py-2 text-xs uppercase tracking-widest"
              >
                <Plus className="w-4 h-4" />
                새 메뉴 추가
              </button>
            </div>

            {showMenuForm && (
              <div className="mb-8">
                <MenuItemForm onSave={handleCreateMenuItem} onCancel={() => setShowMenuForm(false)} />
              </div>
            )}

            {editingItem && (
              <div className="mb-8">
                <MenuItemForm item={editingItem} onSave={handleUpdateMenuItem} onCancel={() => setEditingItem(null)} />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.map((item) => (
                <div key={item.id} className="bg-[#222] rounded-sm overflow-hidden border border-white/5">
                  <div className="aspect-square relative">
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                    {!item.is_active && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="text-white/50 text-sm uppercase tracking-widest">비활성</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-white font-medium">{item.name}</h3>
                        <p className="text-gray-500 text-sm">{item.eng_name}</p>
                      </div>
                      <span className="text-[#c57637] font-medium">₩{item.price.toLocaleString()}</span>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => setEditingItem(item)}
                        className="flex-1 flex items-center justify-center gap-1 py-2 border border-white/10 hover:bg-white/5 text-xs uppercase tracking-widest"
                      >
                        <Edit2 className="w-3 h-3" />
                        수정
                      </button>
                      <button
                        onClick={() => handleDeleteMenuItem(item.id)}
                        className="flex items-center justify-center gap-1 px-3 py-2 border border-red-900/30 text-red-400 hover:bg-red-900/20 text-xs uppercase tracking-widest"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {menuItems.length === 0 && !showMenuForm && (
              <div className="text-center text-gray-600 py-12">
                <p>등록된 메뉴가 없습니다. 새 메뉴를 추가해주세요.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
