"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { PortfolioItem } from "@/data/portfolio";
import PortfolioForm from "./PortfolioForm";

interface PortfolioTableProps {
  items: PortfolioItem[];
}

export default function PortfolioTable({ items: initialItems }: PortfolioTableProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<PortfolioItem | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [reordering, setReordering] = useState(false);

  // 서버 새로고침 후 props 동기화
  useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);

  // ── 드래그 앤 드롭 ──────────────────────────────────────
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverIndex !== index) setDragOverIndex(index);
  };

  const handleDrop = async (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }

    // 낙관적(optimistic) 업데이트
    const newItems = [...items];
    const [moved] = newItems.splice(dragIndex, 1);
    newItems.splice(dropIndex, 0, moved);
    setItems(newItems);
    setDragIndex(null);
    setDragOverIndex(null);

    // 서버에 저장
    setReordering(true);
    try {
      await fetch("/api/portfolio/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: newItems.map((i) => i.id) }),
      });
      router.refresh();
    } finally {
      setReordering(false);
    }
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

  // ── CRUD ────────────────────────────────────────────────
  const handleDelete = async (id: number) => {
    if (!confirm("정말 삭제하시겠습니까?")) return;
    setDeletingId(id);

    // optimistic UI: 즉시 목록에서 제거
    const prevItems = [...items];
    setItems((prev) => prev.filter((item) => item.id !== id));

    try {
      const res = await fetch(`/api/portfolio/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("delete failed");
      router.refresh();
    } catch {
      // 실패 시 롤백
      setItems(prevItems);
      alert("삭제에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleAdd = () => {
    setEditItem(null);
    setShowForm(true);
  };

  const handleEdit = (item: PortfolioItem) => {
    setEditItem(item);
    setShowForm(true);
  };

  const handleFormSuccess = (newItem?: PortfolioItem) => {
    setShowForm(false);
    if (editItem && newItem) {
      // optimistic: 수정된 항목 즉시 반영
      setItems((prev) => prev.map((item) => (item.id === newItem.id ? newItem : item)));
    } else if (newItem) {
      // optimistic: 새 항목 즉시 추가
      setItems((prev) => [...prev, newItem]);
    }
    setEditItem(null);
    router.refresh();
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">포트폴리오 관리</h1>
          <p className="text-sm text-[#888888] mt-1">
            총 {items.length}개 항목
            {reordering && (
              <span className="ml-2 text-[#e63946]">저장 중...</span>
            )}
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-[#e63946] text-white rounded-lg hover:bg-[#e63946]/80 transition-colors text-sm font-medium"
        >
          + 새 항목 추가
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full">
          <thead>
            <tr className="bg-[#1a1a1a] border-b border-white/10">
              <th className="px-3 py-3 w-8" title="드래그하여 순서 변경" />
              <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">
                썸네일
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">
                제목
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">
                카테고리
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">
                클라이언트
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[#888888] uppercase tracking-wider">
                작업
              </th>
            </tr>
          </thead>
          <tbody className="bg-[#0a0a0a] divide-y divide-white/5">
            {items.map((item, index) => {
              const isDragging = dragIndex === index;
              const isDropTarget = dragOverIndex === index && dragIndex !== index;

              return (
                <tr
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragEnd={handleDragEnd}
                  className={[
                    "transition-colors",
                    isDragging ? "opacity-40" : "opacity-100",
                    isDropTarget
                      ? "border-t-2 border-t-[#e63946]"
                      : "hover:bg-white/5",
                  ].join(" ")}
                >
                  {/* 드래그 핸들 */}
                  <td className="px-3 py-3 cursor-grab active:cursor-grabbing text-[#444] hover:text-[#888888] select-none text-center">
                    ⠿
                  </td>
                  <td className="px-4 py-3">
                    {item.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-20 h-12 object-cover rounded"
                        draggable={false}
                      />
                    ) : (
                      <div className="w-20 h-12 bg-white/10 rounded flex items-center justify-center text-xs text-[#888888]">
                        없음
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium">{item.title}</div>
                    <div className="text-xs text-[#888888] mt-0.5 line-clamp-1">
                      {item.description}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-[#e63946]/20 text-[#e63946] rounded-full text-xs">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#888888]">
                    {item.client}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="px-3 py-1 text-xs bg-white/10 hover:bg-white/20 rounded transition-colors"
                      >
                        수정
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                        className="px-3 py-1 text-xs bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded transition-colors disabled:opacity-50"
                      >
                        {deletingId === item.id ? "삭제 중..." : "삭제"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {items.length === 0 && (
          <div className="text-center py-12 text-[#888888]">
            <p>포트폴리오 항목이 없습니다.</p>
            <button
              onClick={handleAdd}
              className="mt-4 text-sm text-[#e63946] hover:underline"
            >
              첫 번째 항목 추가하기
            </button>
          </div>
        )}
      </div>

      {showForm && (
        <PortfolioForm
          item={editItem}
          onClose={() => {
            setShowForm(false);
            setEditItem(null);
          }}
          onSuccess={handleFormSuccess}
        />
      )}
    </>
  );
}
