window.addEventListener("message",function(event){
	switch (event["data"]["Action"]){
		case "Show":
			$("#Arena").css("display","block");
		break;

		case "Hide":
			$("#Arena").css("display","none");
		break;

		case "Players":
			var d = event["data"];
			var html = "";

			if (d.Mode === "tdm") {
				var myTeam = d.Team || "";
				var myClass = myTeam === "Alpha" ? "team-alpha" : "team-bravo";
				html += `<b class="${myClass}">EQUIPE ${myTeam.toUpperCase()}</b><br>`;
				html += `<b><span class="team-alpha">ALPHA: ${d.AlphaScore}</span> <span class="vs">VS</span> <span class="team-bravo">BRAVO: ${d.BravoScore}</span> / ${d.ScoreLimit}</b><br>`;
				html += `<b>ABATES CONSECUTIVOS: ${d.Streek}</b><br>`;
				html += `<b>JOGADORES: ${d.Players}</b>`;
			} else if (d.Mode === "gungame") {
				html += `<b class="gungame-weapon">ARMA: ${d.Weapon} (${d.Level}/${d.Total})</b><br>`;
				html += `<b>ABATES CONSECUTIVOS: ${d.Streek}</b><br>`;
				html += `<b>JOGADORES: ${d.Players}</b>`;
			} else {
				html += `<b>MORTES CONSECUTIVAS: ${d.Streek}</b><br>`;
				html += `<b>JOGADORES PARTICIPANTES: ${d.Players}</b>`;
			}

			$("#Arena").html(html);
		break;

		case "MatchEnd":
			var d = event["data"];
			var msg = "";

			if (d.Mode === "tdm") {
				var winClass = d.Winner === "Alpha" ? "team-alpha" : "team-bravo";
				msg = `<b class="match-end">EQUIPE <span class="${winClass}">${d.Winner.toUpperCase()}</span> VENCEU!</b>`;
			} else if (d.Mode === "gungame") {
				msg = `<b class="match-end">${d.Winner} VENCEU O GUN GAME!</b>`;
			}

			$("#Arena").html(msg);
		break;
	}
});
