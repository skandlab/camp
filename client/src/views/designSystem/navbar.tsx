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
	<Grid.Row className="menuRow">
		<Grid.Column>
			<Menu fluid color="teal" inverted>
				<Menu.Item>
					<Image
						size="mini"
						src={URL_NAVBAR_LOGO}
						alt="CaMP-logo"
						onClick={() => browserHistory.push("/")}
					/>
				</Menu.Item>
				<Menu.Item>
					<Header inverted>
						<Responsive maxWidth={1004}>CaMP</Responsive>
						<Responsive minWidth={1005}>
							CaMP -{" "}
							<em>
								<small>Cancer Metabolic Pathway Viewer</small>
							</em>
						</Responsive>
					</Header>
				</Menu.Item>
				<Menu.Menu position="right">
					<Menu.Item
						name="Home"
						active={props.currentUrl === ROUTE_HOME}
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
						active={
							props.currentUrl === ROUTE_HEATMAP ||
							props.currentUrl.startsWith("/ui/image")
						}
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
