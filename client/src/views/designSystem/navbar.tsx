import React from "react";
import { Grid, Menu, Header, Image, Responsive } from "semantic-ui-react";

import {
	URL_NAVBAR_LOGO,
	ROUTE_HEATMAP,
	ROUTE_PATHWAY_SEARCH,
	ROUTE_HOME,
	ROUTE_TEAM,
	ROUTE_ERROR
} from "../../utils/constants";
import { browserHistory } from "../../utils/browser_history";

interface Props {
	currentUrl: string;
}

const MenuItems = [
	{
		name: "Home",
		route: ROUTE_HOME
	},
	{
		name: "Browse Pathways",
		route: ROUTE_PATHWAY_SEARCH
	},
	{
		name: "Compare Pathways",
		route: ROUTE_HEATMAP
	},
	{
		name: "Team",
		route: ROUTE_TEAM
	}
];

export const Navbar = (props: Props) => {
	let activeIndex = 0;

	if (props.currentUrl.startsWith(ROUTE_PATHWAY_SEARCH)) {
		activeIndex = 1;
	}
	if (props.currentUrl.startsWith(ROUTE_HEATMAP)) {
		activeIndex = 2;
	}
	if (props.currentUrl === ROUTE_TEAM) {
		activeIndex = 3;
	}
	if (props.currentUrl === ROUTE_ERROR) {
		activeIndex = 4;
	}

	return (
		<Grid.Row centered className="menuRow">
			<Grid.Column widescreen="12" computer="15">
				<Menu fluid borderless>
					<Menu.Item>
						<Image
							size="mini"
							src={URL_NAVBAR_LOGO}
							alt="CaMP-logo"
							onClick={() => browserHistory.push(ROUTE_HOME)}
						/>
					</Menu.Item>
					<Menu.Item>
						<Header as="h2">
							<Responsive maxWidth={1004}>CaMP</Responsive>
							<Responsive minWidth={1005}>
								<b>CaMP</b> -
								<small> Cancer Metabolic Pathway Viewer</small>
							</Responsive>
						</Header>
					</Menu.Item>
					<Menu.Menu position="right">
						{MenuItems.map((val, index) => (
							<Menu.Item
								key={val.route}
								name={val.name}
								active={activeIndex === index}
								onClick={() => browserHistory.push(val.route)}
							/>
						))}
					</Menu.Menu>
				</Menu>
			</Grid.Column>
		</Grid.Row>
	);
};
