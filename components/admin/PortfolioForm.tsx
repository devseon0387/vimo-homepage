"use client";

import { useState } from "react";
import type { PortfolioItem, Category } from "@/data/portfolio";
import { categories } from "@/data/portfolio";
import ImageUploader from "./ImageUploader";

interface PortfolioFormProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PortfolioForm({
  item,
  onClose,
  onSuccess,
}: PortfolioFormProps) {
  const isEdit = item !== null;
  const [form, setForm] = useState({
    title: item?.title ?? "",
    category: (item?.category ?? "광고") as Category,
    thumbnail: item?.thumbnail ?? "",
    videoUrl: item?.videoUrl ?? "",
    client: item?.client ?? "",
    description: item?.description ?? "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const url = isEdit ? `/api/portfolio/${item!.id}` : "/api/portfolio";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "요청에 실패했습니다.");
      }

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const categoryOptions = categories.filter((c) => c !== "전체");

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1a1a] rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {isEdit ? "포트폴리오 수정" : "포트폴리오 추가"}
            </h2>
            <button
              onClick={onClose}
              className="text-[#888888] hover:text-white transition-colors text-xl leading-none"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-[#888888] mb-1">
                제목 *
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-white/10 rounded-lg focus:outline-none focus:border-[#e63946] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm text-[#888888] mb-1">
                카테고리 *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-white/10 rounded-lg focus:outline-none focus:border-[#e63946] text-sm"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-[#888888] mb-1">
                썸네일
              </label>
              <ImageUploader
                value={form.thumbnail}
                onChange={(url) =>
                  setForm((prev) => ({ ...prev, thumbnail: url }))
                }
              />
            </div>

            <div>
              <label className="block text-sm text-[#888888] mb-1">
                동영상 URL *
              </label>
              <input
                name="videoUrl"
                value={form.videoUrl}
                onChange={handleChange}
                required
                placeholder="https://www.youtube.com/embed/..."
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-white/10 rounded-lg focus:outline-none focus:border-[#e63946] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm text-[#888888] mb-1">
                클라이언트 *
              </label>
              <input
                name="client"
                value={form.client}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-white/10 rounded-lg focus:outline-none focus:border-[#e63946] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm text-[#888888] mb-1">
                설명 *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={3}
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-white/10 rounded-lg focus:outline-none focus:border-[#e63946] text-sm resize-none"
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-white/20 rounded-lg hover:border-white/40 transition-colors text-sm"
              >
                취소
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-[#e63946] text-white rounded-lg hover:bg-[#e63946]/80 transition-colors disabled:opacity-50 text-sm font-medium"
              >
                {loading ? "처리 중..." : isEdit ? "수정 완료" : "추가"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
