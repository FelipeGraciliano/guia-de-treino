<script setup lang="ts">
import { ref } from 'vue';
import { useDietStore } from '../stores/dietStore';
import { useAppStore } from '../stores/appStore';
import DietTrackerPanel from '../components/diet/DietTrackerPanel.vue';

const diet = useDietStore();
const appStore = useAppStore();
const activeTab = ref<'diary' | 'goals'>('diary');
const dietBackupInputRef = ref<HTMLInputElement | null>(null);

async function onBackupFileSelected(e: Event) {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  if (!confirm('Importar este backup vai restaurar seus treinos, dieta e combos salvos neste aparelho. Continuar?')) {
    input.value = '';
    return;
  }
  await appStore.importProgressFile(file);
  input.value = '';
}
</script>

<template>
  <main class="diet-page-wrap">
    <!-- Barra de Progresso Rumo à Meta (Sempre visível) -->
    <div class="diet-progress-card">
      <div class="dpc-top">
        <span>
          🏆 <b>Rumo ao Físico Alvo ({{ diet.targetW }} kg · Estrutura Forte e Seca)</b>
        </span>
        <span class="dpc-pct">{{ diet.progressPct }}% concluído</span>
      </div>
      <div class="dpc-track">
        <div class="dpc-fill" :style="{ width: diet.progressPct + '%' }"></div>
      </div>
      <div class="dpc-bottom">
        <span>Início: <b>104 kg</b></span>
        <span>
          Atual na Balança: <b>{{ diet.w }} kg</b> (-{{ diet.lostSoFar.toFixed(1) }} kg)
        </span>
        <span>
          Alvo: <b>{{ diet.targetW }} kg</b> (faltam apenas {{ diet.toLoseRemaining }} kg!)
        </span>
      </div>
    </div>

    <!-- Sub-abas da Dieta -->
    <div class="mb-4 flex gap-2">
      <button
        type="button"
        class="flex-1 cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-extrabold transition"
        :class="
          activeTab === 'diary'
            ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-400'
            : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink-dim)] hover:text-[var(--ink)]'
        "
        @click="activeTab = 'diary'"
      >
        🍽️ Diário &amp; Déficit (Hoje / Semana)
      </button>
      <button
        type="button"
        class="flex-1 cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-extrabold transition"
        :class="
          activeTab === 'goals'
            ? 'border-[var(--ink)] bg-[var(--card2)] text-[var(--ink)]'
            : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink-dim)] hover:text-[var(--ink)]'
        "
        @click="activeTab = 'goals'"
      >
        ⚙️ Metas, TMB &amp; Balança
      </button>
    </div>

    <!-- SUB-ABA 1: DIÁRIO ALIMENTAR & DÉFICIT -->
    <DietTrackerPanel v-if="activeTab === 'diary'" />

    <!-- SUB-ABA 2: CALCULADORA DE METAS, MACROS & BALANÇA -->
    <div v-else>
      <div class="diet-inputs-grid">
        <div class="diet-input-item">
          <label for="dietWeightInput">Peso Atual (kg):</label>
          <input id="dietWeightInput" v-model.number="diet.state.weight" type="number" step="0.1" />
        </div>
        <div class="diet-input-item">
          <label for="dietHeightInput">Altura (cm):</label>
          <input id="dietHeightInput" v-model.number="diet.state.height" type="number" step="1" />
        </div>
        <div class="diet-input-item">
          <label for="dietTargetInput">Peso Alvo (kg):</label>
          <input
            id="dietTargetInput"
            v-model.number="diet.state.targetWeight"
            type="number"
            step="0.5"
          />
        </div>
        <div class="diet-input-item">
          <label for="dietActivityInput">Nível de Atividade:</label>
          <select id="dietActivityInput" v-model.number="diet.state.activity">
            <option :value="1.35">Leve (3 treinos/semana)</option>
            <option :value="1.45">Moderado (5 treinos + bike - Padrão)</option>
            <option :value="1.55">Intenso (5 treinos + cardio diário)</option>
          </select>
        </div>
        <div class="diet-input-item">
          <label for="dietDeficitInput">Déficit Diário (kcal):</label>
          <select id="dietDeficitInput" v-model.number="diet.state.customDeficit">
            <option :value="350">Suave (-350 kcal / ~350g por semana)</option>
            <option :value="450">Ideal (-450 kcal / ~500g por semana)</option>
            <option :value="600">Acelerado (-600 kcal / ~650g por semana)</option>
          </select>
        </div>
      </div>

      <div class="diet-mode-tabs">
        <button
          type="button"
          class="diet-tab-btn"
          :class="{ active: diet.state.mode === 'deficit' }"
          @click="diet.state.mode = 'deficit'"
        >
          🔥 Modo Déficit (Secar Gordura)
        </button>
        <button
          type="button"
          class="diet-tab-btn"
          :class="{ active: diet.state.mode === 'maintenance' }"
          @click="diet.state.mode = 'maintenance'"
        >
          🛡️ Modo Manutenção (Dia Livre / Descanso)
        </button>
      </div>

      <div class="diet-stat-cards">
        <div class="diet-stat-card" :class="{ 'active-highlight': diet.state.mode === 'deficit' }">
          <span class="dsc-tag">CALORIAS DO DIA</span>
          <b class="dsc-val">{{ diet.targetCals }} <span>kcal</span></b>
          <span class="dsc-note">
            {{
              diet.state.mode === 'deficit'
                ? `Déficit de -${diet.def} kcal sobre a manutenção`
                : 'Calorias para manter 100% o peso estável'
            }}
          </span>
        </div>
        <div class="diet-stat-card">
          <span class="dsc-tag">TAXA BASAL (TMB)</span>
          <b class="dsc-val">{{ diet.bmr }} <span>kcal</span></b>
          <span class="dsc-note">Gasto mínimo para funções vitais</span>
        </div>
        <div
          class="diet-stat-card"
          :class="{ 'active-highlight': diet.state.mode === 'maintenance' }"
        >
          <span class="dsc-tag">MANUTENÇÃO TOTAL (GCD)</span>
          <b class="dsc-val">{{ diet.tdee }} <span>kcal</span></b>
          <span class="dsc-note">Comer até aqui NÃO engorda</span>
        </div>
      </div>

      <h4 class="mb-2.5 mt-5 text-[13px] uppercase tracking-wider text-[var(--ink-dim)]">
        🍽️ Meta Diária de Macronutrientes ({{
          diet.state.mode === 'deficit' ? 'Secando Gordura' : 'Mantendo Peso'
        }})
      </h4>
      <div class="macro-cards-grid">
        <div class="macro-card macro-prot">
          <div class="mc-head"><span>🥩 Proteína</span><b>{{ diet.protGrams }}g</b></div>
          <div class="mc-sub">{{ diet.pPerKg }}g/kg · {{ diet.protCals }} kcal</div>
          <div class="mc-desc">
            Segura a musculatura dos braços e peitoral enquanto a gordura queima.
          </div>
        </div>
        <div class="macro-card macro-carb">
          <div class="mc-head"><span>🍚 Carboidratos</span><b>{{ diet.carbGrams }}g</b></div>
          <div class="mc-sub">
            {{ (diet.carbGrams / diet.w).toFixed(1) }}g/kg · {{ diet.remainingCals }} kcal
          </div>
          <div class="mc-desc">
            Combustível para treinar pesado e garantir o pump muscular nos treinos.
          </div>
        </div>
        <div class="macro-card macro-fat">
          <div class="mc-head"><span>🥑 Gorduras Boas</span><b>{{ diet.fatGrams }}g</b></div>
          <div class="mc-sub">{{ diet.fPerKg }}g/kg · {{ diet.fatCals }} kcal</div>
          <div class="mc-desc">Produção de testosterona e lubrificação articular.</div>
        </div>
        <div class="macro-card macro-water">
          <div class="mc-head"><span>💧 Água Mínima</span><b>{{ diet.waterLiters }}L</b></div>
          <div class="mc-sub">40ml por kg de peso</div>
          <div class="mc-desc">Elimina retenção líquida e acelera a síntese proteica.</div>
        </div>
      </div>

      <div class="scale-guide-card">
        <div class="sg-title">⚖️ Como Pesar na sua Balança de Cozinha</div>
        <div class="sg-alert">
          <b>💡 Regra Cru vs Grelhado:</b> A carne perde cerca de 25% a 30% de água na chapa. Se
          você pesar <b>já grelhado</b>, 100g tem <b>~31g de proteína</b>. Se pesar <b>cru</b>,
          100g tem <b>~23g de proteína</b>. Mantenha sempre o mesmo padrão!
        </div>
        <div class="scale-table-wrap">
          <table class="scale-table">
            <thead>
              <tr>
                <th>Alimento</th>
                <th>Porção</th>
                <th>Prot</th>
                <th>Carb</th>
                <th>Gord</th>
                <th>Kcal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Peito de frango</b> (grelhado)</td><td>100g</td><td>31g</td><td>0g</td><td>3g</td><td>155 kcal</td>
              </tr>
              <tr>
                <td><b>Patinho moído</b> (grelhado)</td><td>100g</td><td>32g</td><td>0g</td><td>6g</td><td>185 kcal</td>
              </tr>
              <tr>
                <td><b>Ovos inteiros</b></td><td>2 médios</td><td>13g</td><td>1g</td><td>10g</td><td>145 kcal</td>
              </tr>
              <tr>
                <td><b>Arroz branco</b> (cozido)</td><td>100g</td><td>2.5g</td><td>28g</td><td>0.2g</td><td>130 kcal</td>
              </tr>
              <tr>
                <td><b>Batata inglesa</b> (cozida)</td><td>100g</td><td>2g</td><td>19g</td><td>0.1g</td><td>85 kcal 🔥</td>
              </tr>
              <tr>
                <td><b>Banana prata</b></td><td>1 média (~100g)</td><td>1.2g</td><td>23g</td><td>0.2g</td><td>90 kcal</td>
              </tr>
              <tr>
                <td><b>Azeite de oliva</b></td><td>1 colher sopa (~10g)</td><td>0g</td><td>0g</td><td>10g</td><td>90 kcal ⚠️</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="scale-note">
          ⚠️ <b>Atenção ao azeite/óleo:</b> Não jogue direto da garrafa na frigideira! Um fio
          despretensioso pode adicionar 200 a 300 kcal invisíveis. Pese a colher na balança.
        </div>
      </div>

      <div class="diet-safe-card">
        <b>🛡️ O que fazer se não conseguir bater a meta ou tiver evento social?</b>
        <p>
          1. <b>Mude para o Modo Manutenção:</b> Bater até <b>{{ diet.tdee }} kcal</b> no dia NÃO te
          faz engordar. Ele apenas mantém seu peso exatamente onde está por 24 horas.
        </p>
        <p>
          2. <b>Sem desespero:</b> Se exagerar em uma refeição,
          <b>NÃO faça jejum punitivo de 24h</b> nem corte carboidratos a zero no dia seguinte. Apenas
          volte ao plano normal.
        </p>
        <p>
          3. <b>Foco nas Proteínas:</b> Mesmo em dias atípicos, busque bater os
          <b>~{{ diet.protGrams }}g de proteína</b> para não perder músculo.
        </p>
      </div>

      <div class="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-3.5">
        <div class="text-xs font-extrabold text-[var(--ink)]">🛡️ Backup Completo (Treino + Dieta + Combos)</div>
        <p class="mt-1 text-[11px] text-[var(--ink-dim)]">
          Salve um arquivo JSON com seu histórico de cargas, registros da dieta, alimentos personalizados e combos para não perder nada ao trocar de celular ou limpar o navegador.
        </p>
        <div class="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
            @click="appStore.exportProgress()"
          >
            📤 Exportar Backup Completo
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
            @click="dietBackupInputRef?.click()"
          >
            📥 Restaurar Backup (.json)
          </button>
          <input
            ref="dietBackupInputRef"
            type="file"
            accept=".json,application/json"
            class="hidden"
            @change="onBackupFileSelected"
          />
        </div>
      </div>
    </div>
  </main>
</template>
