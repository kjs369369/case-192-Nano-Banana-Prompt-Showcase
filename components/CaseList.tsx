import React, { useState } from 'react';
import type { Category, Case } from '../types';

interface CaseListProps {
  categories: Category[];
  selectedCaseId: string;
  onSelectCase: (caseItem: Case) => void;
}

const CaseList: React.FC<CaseListProps> = ({ categories, selectedCaseId, onSelectCase }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = searchTerm
    ? categories
        .map((category) => ({
          ...category,
          cases: category.cases.filter(
            (caseItem) =>
              caseItem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              caseItem.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
              caseItem.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
              category.name.toLowerCase().includes(searchTerm.toLowerCase())
          ),
        }))
        .filter((category) => category.cases.length > 0)
    : categories;

  return (
    <div className="bg-slate-800/50 rounded-lg h-full flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold">CASE LIST</h2>
        <div className="relative mt-4">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none">
              <path d="M21 21L15.803 15.803M15.803 15.803C17.2092 14.3968 18 12.4925 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18C12.4925 18 14.3968 17.2092 15.803 15.803Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </span>
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="케이스 검색..."
            className="w-full bg-slate-900/70 border border-slate-700 rounded-md py-2 pl-10 pr-4 focus:ring-2 focus:ring-rose-500 focus:outline-none transition-all duration-200"
            aria-label="케이스 검색"
          />
        </div>
      </div>
      <div className="overflow-y-auto p-4 flex-grow">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <div key={category.name} className="mb-6">
              <div className="bg-rose-800 py-2 text-center font-semibold text-slate-100 rounded-lg mb-3 uppercase tracking-wider shadow-md">
                {category.name}
              </div>
              <ul>
                {category.cases.map((caseItem) => (
                  <li key={caseItem.id}>
                    <button
                      onClick={() => onSelectCase(caseItem)}
                      className={`w-full text-left p-3 rounded-md transition-all duration-200 text-sm ${
                        selectedCaseId === caseItem.id
                          ? 'bg-rose-600/20 text-white font-semibold'
                          : 'text-slate-300 hover:bg-slate-700/50'
                      }`}
                    >
                      {caseItem.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
            <div className="text-center text-slate-500 py-8">
                <p>검색 결과가 없습니다.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default CaseList;