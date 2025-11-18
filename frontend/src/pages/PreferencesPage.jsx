import React from "react";
import { useNavigate } from "react-router-dom";
import { Sun, Moon, LineChart, PieChart, BarChart2 } from "lucide-react";
import useAppStore from "../stores/appStore.js";

function PreferencesPage() {
    const navigate = useNavigate();
    const theme = useAppStore((state) => state.theme);
    const toggleTheme = useAppStore((state) => state.toggleTheme);
    const mainChartType = useAppStore((state) => state.mainChartType);
    const setMainChartType = useAppStore((state) => state.setMainChartType);

    const chartOptions = [
        { type: "line", label: "Evolução (Linha)", icon: <LineChart /> },
        { type: "bar", label: "Receita x Despesa (Barra)", icon: <BarChart2 /> },
        { type: "doughnut", label: "Alocação (Rosca)", icon: <PieChart /> },
    ];

    const handleSave = () => {
        // Aqui você pode salvar preferências em localStorage ou API se quiser
        navigate("/app/home"); // redireciona para Home após salvar
    };

    return (
        <section id="preferences-page" className="app-page">
            <div className="preferences-container card">
                <h2>Quase lá!</h2>
                <p>Personalize sua experiência Aureum.</p>

                {/* Tema */}
                <div className="pref-group">
                    <h3>Tema de Aparência</h3>
                    <div className="theme-selector">
            <span>
              <Sun className="icon" />
              Tema Claro
            </span>
                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={theme === "dark"}
                                onChange={toggleTheme}
                            />
                            <span className="slider"></span>
                        </label>
                        <span>
              <Moon className="icon" />
              Tema Escuro
            </span>
                    </div>
                </div>

                {/* Gráfico */}
                <div className="pref-group">
                    <h3>Gráfico Principal (Início)</h3>
                    <div className="chart-selector">
                        {chartOptions.map((opt) => (
                            <div
                                key={opt.type}
                                className={`chart-option ${
                                    mainChartType === opt.type ? "selected" : ""
                                }`}
                                data-chart-type={opt.type}
                                onClick={() => setMainChartType(opt.type)}
                            >
                                {opt.icon}
                                <span>{opt.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Botão salvar */}
                <button
                    className="btn-primary"
                    id="save-prefs-button"
                    style={{ width: "100%" }}
                    onClick={handleSave}
                >
                    Salvar e Continuar
                </button>
            </div>
        </section>
    );
}

export default PreferencesPage;
