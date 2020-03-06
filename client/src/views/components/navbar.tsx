import React from "react";
import { Grid, Menu, Header, Image } from "semantic-ui-react";

import { URL_NAVBAR_LOGO } from "../../utils/constants";
import { history } from "../routes/index";

export const Navbar = () => {
	return (
		<Grid.Row>
			<Grid.Column>
				<Menu fluid inverted borderless>
					<Menu.Item>
						<Image
							size="mini"
							src={URL_NAVBAR_LOGO}
							alt="CaMP-logo"
							onClick={() => history.push("/")}
						/>
					</Menu.Item>
					<Menu.Item>
						<Header inverted>
							CaMP -{" "}
							<em>
								<small>Cancer Metabolic Pathway Viewer</small>
							</em>
						</Header>
					</Menu.Item>
				</Menu>
			</Grid.Column>
		</Grid.Row>
	);
};
