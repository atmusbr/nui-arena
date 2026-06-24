<template>
  <Transition name="arena">
    <div
      v-show="visible"
      class="absolute left-[50px] bottom-[100px] text-[#666] leading-[24px] tracking-[6px] [text-shadow:1px_1px_#000] font-roboto text-[13px]"
    >
      <!-- TDM -->
      <template v-if="display === 'players' && data.Mode === 'tdm'">
        <div>
          <span
            class="font-jura text-[16px] font-light tracking-[2px]"
            :class="data.Team === 'Alpha' ? 'text-alpha' : 'text-bravo'"
          >
            EQUIPE {{ data.Team?.toUpperCase() }}
          </span>
        </div>
        <div>
          <span class="font-jura text-[16px] font-light tracking-[2px]">
            <span class="text-alpha">ALPHA: {{ data.AlphaScore }}</span>
            <span class="text-[#888] text-[12px] mx-1">VS</span>
            <span class="text-bravo">BRAVO: {{ data.BravoScore }}</span>
            / {{ data.ScoreLimit }}
          </span>
        </div>
        <div>
          <span
            class="font-jura text-[16px] font-light tracking-[2px] text-[#ccc]"
          >
            ABATES CONSECUTIVOS: {{ data.Streek }}
          </span>
        </div>
        <div>
          <span
            class="font-jura text-[16px] font-light tracking-[2px] text-[#ccc]"
          >
            JOGADORES: {{ data.Players }}
          </span>
        </div>
      </template>

      <!-- GunGame -->
      <template v-else-if="display === 'players' && data.Mode === 'gungame'">
        <div>
          <span
            class="font-jura text-[16px] font-light tracking-[2px] text-weapon"
          >
            ARMA: {{ data.Weapon }} ({{ data.Level }}/{{ data.Total }})
          </span>
        </div>
        <div>
          <span
            class="font-jura text-[16px] font-light tracking-[2px] text-[#ccc]"
          >
            ABATES CONSECUTIVOS: {{ data.Streek }}
          </span>
        </div>
        <div>
          <span
            class="font-jura text-[16px] font-light tracking-[2px] text-[#ccc]"
          >
            JOGADORES: {{ data.Players }}
          </span>
        </div>
      </template>

      <!-- FFA / default -->
      <template v-else-if="display === 'players'">
        <div>
          <span
            class="font-jura text-[16px] font-light tracking-[2px] text-[#ccc]"
          >
            MORTES CONSECUTIVAS: {{ data.Streek }}
          </span>
        </div>
        <div>
          <span
            class="font-jura text-[16px] font-light tracking-[2px] text-[#ccc]"
          >
            JOGADORES PARTICIPANTES: {{ data.Players }}
          </span>
        </div>
      </template>

      <!-- MatchEnd TDM -->
      <template v-else-if="display === 'matchend' && data.Mode === 'tdm'">
        <div>
          <span
            class="font-jura text-[20px] font-light tracking-[3px] text-matchend"
          >
            EQUIPE
            <span
              :class="data.Winner === 'Alpha' ? 'text-alpha' : 'text-bravo'"
            >
              {{ data.Winner?.toUpperCase() }}
            </span>
            VENCEU!
          </span>
        </div>
      </template>

      <!-- MatchEnd GunGame -->
      <template v-else-if="display === 'matchend' && data.Mode === 'gungame'">
        <div>
          <span
            class="font-jura text-[20px] font-light tracking-[3px] text-matchend"
          >
            {{ data.Winner }} VENCEU O GUN GAME!
          </span>
        </div>
      </template>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted } from "vue";

const visible = ref(false);
const display = ref("players");
const data = ref({});

onMounted(() => {
  window.addEventListener("message", (event) => {
    const d = event.data;
    switch (d?.Action) {
      case "Show":
        visible.value = true;
        break;
      case "Hide":
        visible.value = false;
        break;
      case "Players":
        data.value = d;
        display.value = "players";
        break;
      case "MatchEnd":
        data.value = d;
        display.value = "matchend";
        break;
    }
  });
});
</script>
