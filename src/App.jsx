import { useState } from 'react'
import './App.css'
import data from './assets/data.js';

function App() {
	const [team, setTeam] = useState([]);
	const [money, setMoney] = useState(100);
	const [creditsTheme, setCreditsTheme] = useState('credits');
	const [zombieFighters, setZombieFighters] = useState(data);
	const [toastTheme, setToastTheme] = useState('');
	const strength = team.reduce((a,b) => a += b.strength, 0);
	const agility = team.reduce((a,b) => a += b.agility, 0);

	const toast = (message) => {
		const target = document.getElementById('toast');
		target.textContent = message;
		setToastTheme('show');
		setTimeout(()=>setToastTheme('show show-with-transition'), 50);
		setTimeout(()=>setToastTheme('show'), 4000);
		setTimeout(()=>setToastTheme(''), 4300);
		return;
	}


	function handleAddFighter(member) {
		if (money < member.price) {
			toast("Not Enough Credits");
			setCreditsTheme('not-enough-credits');
			setTimeout(()=>setCreditsTheme(''), 4000);
			return;
		};

		setMoney(money - member.price);
		setZombieFighters(zombieFighters.filter(el => el.id !== member.id));
		setTeam([...team, member]);
	}
	
	function handleRemoveFighter(member) {
		setMoney(money + member.price);
		setTeam(team.filter(el => el.id !== member.id));
		setZombieFighters([...zombieFighters, member]);
	}

	return (
		<>
		<div className="title-block">
			<p>Reactville is on high alert! As bizarre rumors turn into chilling reality, the city council has called for immediate action to safeguard the town and its inhabitants - against a looming zombie apocalypse!<br/>
			Your mission is to strategically assemble a survival team, handpicking members from the city&rsquo;s diverse population, each bringing their unique skills and quirks. As the city&rsquo;s newly appointed Survival Strategist, you will manage your team&rsquo;s skills, resources, and stats.</p>
		</div>
		<main>
		<div id="toast" className={`toast ${toastTheme}`}></div>
		<div className="credits-wrapper">
			<p className={`credits ${creditsTheme}`}>🪙 Credits: {money}</p>
			<p className="credits">💪 Team Strength: {strength}</p>
			<p className="credits">💃 Team Agility: {agility}</p>
		</div>
		<h2>Pick Your Team</h2>
		<div className="zombies-wrapper cards-wrapper">
			<ul>
			{zombieFighters.map(member => 
				<li key={member.id}>
					<img src={member.img} />
					<div>
						<h4>{member.name}</h4>
						<h5>{member.price} Credits</h5>
						<div>Strength: {member.strength}</div>
						<div>Agility: {member.agility}</div>
						<button type="button" 
						onClick={()=>handleAddFighter(member)}
						style={{float:'right'}}
						>Add</button>
					</div>
				</li>
			)}
			</ul>
		</div>

		<h2>My Team</h2>
		<div className="my-team-wrapper cards-wrapper">
			{team.length === 0 && <p>Pick Some Team Members!</p>}
			<ul>
			{team.map(member => 
				<li key={member.id}>
					<img src={member.img} />
					<div>
						<h4>{member.name}</h4>
						<h5>{member.price} Credits</h5>
						<div>Strength: {member.strength}</div>
						<div>Agility: {member.agility}</div>
						<button type="button" 
						onClick={()=>handleRemoveFighter(member)}
						style={{float:'right'}}
						>Remove</button>
					</div>
				</li>
			)}
			</ul>
		</div>
		</main>
		</>
	)
}

export default App
