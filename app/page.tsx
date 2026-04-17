'use client';

import { useState } from 'react';
import Image from 'next/image';
import * as XLSX from 'xlsx';
import * as XLSXStyle from 'xlsx-js-style';

interface MenuDay {
  plato: string;
  ensalada: string;
  postre: string;
}

interface MenuWeek {
  [key: string]: MenuDay;
}

interface MonthMenu {
  [key: string]: MenuWeek;
}

export default function Home() {
  const [menu, setMenu] = useState<MonthMenu>({
    semana1: {
      lunes: { plato: '', ensalada: '', postre: '' },
      martes: { plato: '', ensalada: '', postre: '' },
      miercoles: { plato: '', ensalada: '', postre: '' },
      jueves: { plato: '', ensalada: '', postre: '' },
      viernes: { plato: '', ensalada: '', postre: '' },
    },
    semana2: {
      lunes: { plato: '', ensalada: '', postre: '' },
      martes: { plato: '', ensalada: '', postre: '' },
      miercoles: { plato: '', ensalada: '', postre: '' },
      jueves: { plato: '', ensalada: '', postre: '' },
      viernes: { plato: '', ensalada: '', postre: '' },
    },
    semana3: {
      lunes: { plato: '', ensalada: '', postre: '' },
      martes: { plato: '', ensalada: '', postre: '' },
      miercoles: { plato: '', ensalada: '', postre: '' },
      jueves: { plato: '', ensalada: '', postre: '' },
      viernes: { plato: '', ensalada: '', postre: '' },
    },
    semana4: {
      lunes: { plato: '', ensalada: '', postre: '' },
      martes: { plato: '', ensalada: '', postre: '' },
      miercoles: { plato: '', ensalada: '', postre: '' },
      jueves: { plato: '', ensalada: '', postre: '' },
      viernes: { plato: '', ensalada: '', postre: '' },
    },
  });

  const [activeWeek, setActiveWeek] = useState('semana1');
  const [isExporting, setIsExporting] = useState(false);

  const days = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
  const dayLabels: { [key: string]: string } = {
    lunes: 'Lunes',
    martes: 'Martes',
    miercoles: 'Miércoles',
    jueves: 'Jueves',
    viernes: 'Viernes',
  };
  const weekLabels: { [key: string]: string } = {
    semana1: 'Semana 1',
    semana2: 'Semana 2',
    semana3: 'Semana 3',
    semana4: 'Semana 4',
  };

  const handleInputChange = (week: string, day: string, field: string, value: string) => {
    setMenu(prev => ({
      ...prev,
      [week]: {
        ...prev[week],
        [day]: {
          ...prev[week][day],
          [field]: value,
        },
      },
    }));
  };

  const isWeekComplete = (week: string) => {
    return days.every(day => menu[week][day].plato && menu[week][day].ensalada && menu[week][day].postre);
  };

  const getProgressPercentage = (week: string) => {
    const totalFields = days.length * 3;
    const filledFields = days.reduce((count, day) => {
      return count + (menu[week][day].plato ? 1 : 0) + (menu[week][day].ensalada ? 1 : 0) + (menu[week][day].postre ? 1 : 0);
    }, 0);
    return Math.round((filledFields / totalFields) * 100);
  };

  const exportToExcel = () => {
    setIsExporting(true);
    try {
      const wb = XLSX.utils.book_new();

      // Definir estilos
      const titleStyle = {
        font: { bold: true, color: { rgb: 'FFFFFF' }, size: 16 },
        fill: { fgColor: { rgb: 'DC2626' } },
        alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
        border: {
          top: { style: 'thin', color: { rgb: '1A1A1A' } },
          bottom: { style: 'thin', color: { rgb: '1A1A1A' } },
          left: { style: 'thin', color: { rgb: '1A1A1A' } },
          right: { style: 'thin', color: { rgb: '1A1A1A' } },
        },
      };

      const weekTitleStyle = {
        font: { bold: true, color: { rgb: 'FFFFFF' }, size: 12 },
        fill: { fgColor: { rgb: '991B1B' } },
        alignment: { horizontal: 'left', vertical: 'center' },
        border: {
          top: { style: 'thin', color: { rgb: '1A1A1A' } },
          bottom: { style: 'thin', color: { rgb: '1A1A1A' } },
          left: { style: 'thin', color: { rgb: '1A1A1A' } },
          right: { style: 'thin', color: { rgb: '1A1A1A' } },
        },
      };

      const headerStyle = {
        font: { bold: true, color: { rgb: 'FFFFFF' }, size: 11 },
        fill: { fgColor: { rgb: 'DC2626' } },
        alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
        border: {
          top: { style: 'thin', color: { rgb: '1A1A1A' } },
          bottom: { style: 'thin', color: { rgb: '1A1A1A' } },
          left: { style: 'thin', color: { rgb: '1A1A1A' } },
          right: { style: 'thin', color: { rgb: '1A1A1A' } },
        },
      };

      const dayStyle = {
        font: { bold: true, color: { rgb: '1A1A1A' }, size: 10 },
        fill: { fgColor: { rgb: 'F5F5F5' } },
        alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
        border: {
          top: { style: 'thin', color: { rgb: '999999' } },
          bottom: { style: 'thin', color: { rgb: '999999' } },
          left: { style: 'thin', color: { rgb: '999999' } },
          right: { style: 'thin', color: { rgb: '999999' } },
        },
      };

      const platoStyle = {
        font: { color: { rgb: '1A1A1A' }, size: 10 },
        fill: { fgColor: { rgb: 'FEE2E2' } },
        alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
        border: {
          top: { style: 'thin', color: { rgb: '999999' } },
          bottom: { style: 'thin', color: { rgb: '999999' } },
          left: { style: 'thin', color: { rgb: '999999' } },
          right: { style: 'thin', color: { rgb: '999999' } },
        },
      };

      const ensaladaStyle = {
        font: { color: { rgb: '1A1A1A' }, size: 10 },
        fill: { fgColor: { rgb: 'DCFCE7' } },
        alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
        border: {
          top: { style: 'thin', color: { rgb: '999999' } },
          bottom: { style: 'thin', color: { rgb: '999999' } },
          left: { style: 'thin', color: { rgb: '999999' } },
          right: { style: 'thin', color: { rgb: '999999' } },
        },
      };

      const postreStyle = {
        font: { color: { rgb: '1A1A1A' }, size: 10 },
        fill: { fgColor: { rgb: 'FEF3C7' } },
        alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
        border: {
          top: { style: 'thin', color: { rgb: '999999' } },
          bottom: { style: 'thin', color: { rgb: '999999' } },
          left: { style: 'thin', color: { rgb: '999999' } },
          right: { style: 'thin', color: { rgb: '999999' } },
        },
      };

      // Crear hoja completa
      const allData = [['MENÚ MENSUAL - SABORES DE CASA']];
      const merges: any[] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 3 } }];

      let currentRow = 2;

      Object.keys(menu).forEach(weekKey => {
        allData[currentRow] = [weekLabels[weekKey]];
        merges.push({ s: { r: currentRow, c: 0 }, e: { r: currentRow, c: 3 } });
        currentRow++;

        allData[currentRow] = ['Día', 'Plato de Fondo', 'Ensalada', 'Postre'];
        currentRow++;

        days.forEach(day => {
          const dayData = menu[weekKey][day];
          allData[currentRow] = [dayLabels[day], dayData.plato, dayData.ensalada, dayData.postre];
          currentRow++;
        });

        currentRow++;
      });

      const wsAll = XLSX.utils.aoa_to_sheet(allData);
      wsAll['!cols'] = [{ wch: 18 }, { wch: 30 }, { wch: 30 }, { wch: 30 }];
      wsAll['!merges'] = merges;

      // Aplicar estilos
      wsAll['A1'].s = titleStyle;

      currentRow = 2;
      Object.keys(menu).forEach(weekKey => {
        wsAll[`A${currentRow + 1}`].s = weekTitleStyle;
        currentRow++;

        ['A', 'B', 'C', 'D'].forEach(col => {
          wsAll[`${col}${currentRow + 1}`].s = headerStyle;
        });
        currentRow++;

        days.forEach(() => {
          wsAll[`A${currentRow + 1}`].s = dayStyle;
          wsAll[`B${currentRow + 1}`].s = platoStyle;
          wsAll[`C${currentRow + 1}`].s = ensaladaStyle;
          wsAll[`D${currentRow + 1}`].s = postreStyle;
          currentRow++;
        });

        currentRow++;
      });

      XLSXStyle.utils.book_append_sheet(wb, wsAll, 'Resumen');

      // Crear hojas individuales por semana
      Object.keys(menu).forEach(weekKey => {
        const weekData = [['SABORES DE CASA'], [weekLabels[weekKey]], [], ['Día', 'Plato de Fondo', 'Ensalada', 'Postre']];
        const weekMerges = [
          { s: { r: 0, c: 0 }, e: { r: 0, c: 3 } },
          { s: { r: 1, c: 0 }, e: { r: 1, c: 3 } },
        ];

        days.forEach(day => {
          const dayData = menu[weekKey][day];
          weekData.push([dayLabels[day], dayData.plato, dayData.ensalada, dayData.postre]);
        });

        const weekWs = XLSX.utils.aoa_to_sheet(weekData);
        weekWs['!cols'] = [{ wch: 18 }, { wch: 30 }, { wch: 30 }, { wch: 30 }];
        weekWs['!merges'] = weekMerges;

        // Estilos para hoja individual
        weekWs['A1'].s = titleStyle;
        weekWs['A2'].s = weekTitleStyle;

        ['A', 'B', 'C', 'D'].forEach(col => {
          weekWs[`${col}4`].s = headerStyle;
        });

        days.forEach((_, idx) => {
          const row = 5 + idx;
          weekWs[`A${row}`].s = dayStyle;
          weekWs[`B${row}`].s = platoStyle;
          weekWs[`C${row}`].s = ensaladaStyle;
          weekWs[`D${row}`].s = postreStyle;
        });

        XLSXStyle.utils.book_append_sheet(wb, weekWs, weekLabels[weekKey]);
      });

      XLSXStyle.writeFile(wb, 'menu_sabores_de_casa.xlsx');
    } finally {
      setIsExporting(false);
    }
  };

  const clearForm = () => {
    setMenu({
      semana1: {
        lunes: { plato: '', ensalada: '', postre: '' },
        martes: { plato: '', ensalada: '', postre: '' },
        miercoles: { plato: '', ensalada: '', postre: '' },
        jueves: { plato: '', ensalada: '', postre: '' },
        viernes: { plato: '', ensalada: '', postre: '' },
      },
      semana2: {
        lunes: { plato: '', ensalada: '', postre: '' },
        martes: { plato: '', ensalada: '', postre: '' },
        miercoles: { plato: '', ensalada: '', postre: '' },
        jueves: { plato: '', ensalada: '', postre: '' },
        viernes: { plato: '', ensalada: '', postre: '' },
      },
      semana3: {
        lunes: { plato: '', ensalada: '', postre: '' },
        martes: { plato: '', ensalada: '', postre: '' },
        miercoles: { plato: '', ensalada: '', postre: '' },
        jueves: { plato: '', ensalada: '', postre: '' },
        viernes: { plato: '', ensalada: '', postre: '' },
      },
      semana4: {
        lunes: { plato: '', ensalada: '', postre: '' },
        martes: { plato: '', ensalada: '', postre: '' },
        miercoles: { plato: '', ensalada: '', postre: '' },
        jueves: { plato: '', ensalada: '', postre: '' },
        viernes: { plato: '', ensalada: '', postre: '' },
      },
    });
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header Premium */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 relative rounded-lg overflow-hidden">
              <Image
                src="/logo.png"
                alt="Sabores de Casa"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Sabores de Casa</h1>
              <p className="text-xs text-muted-foreground">Gestor de Menús Mensual</p>
            </div>
          </div>
          <button
            onClick={exportToExcel}
            disabled={isExporting}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 hover:shadow-lg hover:shadow-primary/30"
          >
            {isExporting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Descargando...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Descargar Excel
              </>
            )}
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Week Tabs */}
        <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
          {Object.keys(menu).map(week => {
            const isActive = activeWeek === week;
            const isComplete = isWeekComplete(week);
            const progress = getProgressPercentage(week);

            return (
              <button
                key={week}
                onClick={() => setActiveWeek(week)}
                className={`flex-shrink-0 px-6 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 ${
                  isActive
                    ? 'bg-primary text-white shadow-lg shadow-primary/40 scale-105'
                    : 'bg-white text-foreground border-2 border-border hover:border-primary/50'
                }`}
              >
                <span>{weekLabels[week]}</span>
                <div className="flex items-center gap-1">
                  <div className="text-xs font-bold">{progress}%</div>
                  {isComplete && <span className="text-lg">✓</span>}
                </div>
              </button>
            );
          })}
        </div>

        {/* Days Grid */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {days.map((day, index) => {
              const isFilled = menu[activeWeek][day].plato && menu[activeWeek][day].ensalada && menu[activeWeek][day].postre;

              return (
                <div
                  key={day}
                  className="group bg-white rounded-2xl p-8 border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <h3 className="text-xl font-bold text-foreground mb-6 pb-3 border-b-2 border-border group-hover:border-primary transition-colors">
                    {dayLabels[day]}
                  </h3>

                  <div className="space-y-5">
                    {/* Plato de Fondo */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <span className="text-lg">🍽️</span>
                        Plato de Fondo
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Pechuga con puré"
                        value={menu[activeWeek][day].plato}
                        onChange={e => handleInputChange(activeWeek, day, 'plato', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 bg-secondary text-foreground placeholder-muted-foreground"
                      />
                    </div>

                    {/* Ensalada */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <span className="text-lg">🥗</span>
                        Ensalada
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Ensalada mixta"
                        value={menu[activeWeek][day].ensalada}
                        onChange={e => handleInputChange(activeWeek, day, 'ensalada', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 bg-secondary text-foreground placeholder-muted-foreground"
                      />
                    </div>

                    {/* Postre */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <span className="text-lg">🍰</span>
                        Postre
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Flan casero"
                        value={menu[activeWeek][day].postre}
                        onChange={e => handleInputChange(activeWeek, day, 'postre', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 bg-secondary text-foreground placeholder-muted-foreground"
                      />
                    </div>

                    {/* Indicador de Completitud */}
                    {isFilled && (
                      <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/30 flex items-center gap-2 animate-bounce-in">
                        <span className="text-primary text-lg">✓</span>
                        <span className="text-sm font-semibold text-primary">Día completado</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="flex gap-4 justify-center mt-12">
          <button
            onClick={clearForm}
            className="px-8 py-3 border-2 border-foreground text-foreground rounded-lg font-semibold hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Limpiar Formulario
          </button>
        </div>

        {/* Resumen Visual */}
        <div className="mt-16 p-8 bg-white rounded-2xl border-2 border-primary/30">
          <h2 className="text-xl font-bold text-foreground mb-6">Resumen del Mes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.keys(menu).map(week => {
              const progress = getProgressPercentage(week);
              const isComplete = isWeekComplete(week);

              return (
                <div key={week} className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-3">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="48" cy="48" r="40" fill="none" stroke="#e5e5e5" strokeWidth="4" />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth="4"
                        strokeDasharray={`${(progress / 100) * 251.2} 251.2`}
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">{progress}%</span>
                    </div>
                  </div>
                  <p className="font-semibold text-foreground">{weekLabels[week]}</p>
                  {isComplete && <p className="text-sm text-primary font-bold mt-1">✓ Completada</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes bounce-in {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
          opacity: 0;
        }
        
        .animate-bounce-in {
          animation: bounce-in 0.3s ease-out;
        }
      `}</style>
    </main>
  );
}
