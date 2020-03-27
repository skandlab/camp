import React from "react";
import { Grid, Menu, Header, Image, Responsive } from "semantic-ui-react";

import {
	URL_NAVBAR_LOGO,
	ROUTE_HEATMAP,
	ROUTE_PATHWAY_SEARCH,
	ROUTE_HOME,
	ROUTE_TEAM
} from "../../utils/constants";
import { browserHistory } from "../../utils/browser_history";

interface Props {
	currentUrl: string;
}

export const Navbar = (props: Props) => (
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
					<Menu.Item
						name="Home"
						active={
							props.currentUrl === ROUTE_HOME ||
							props.currentUrl === "/"
						}
						onClick={() => browserHistory.push(ROUTE_HOME)}
					/>
					<Menu.Item
						name="Browse Pathways"
						active={props.currentUrl === ROUTE_PATHWAY_SEARCH}
						onClick={() =>
							browserHistory.push(ROUTE_PATHWAY_SEARCH)
						}
					/>
					<Menu.Item
						name="Compare Pathways"
						active={props.currentUrl === ROUTE_HEATMAP}
						onClick={() => browserHistory.push(ROUTE_HEATMAP)}
					/>
					<Menu.Item
						name="Team"
						active={props.currentUrl === ROUTE_TEAM}
						onClick={() => browserHistory.push(ROUTE_TEAM)}
					/>
				</Menu.Menu>
			</Menu>
		</Grid.Column>
	</Grid.Row>
);
