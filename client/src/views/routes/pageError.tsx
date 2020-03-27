import React from "react";
import { Grid, Header, Icon, Button } from "semantic-ui-react";
import { browserHistory } from "../../utils/browser_history";
import { GridColumn } from "../designSystem/gridColumn";

export const ErrorPage = () => (
	<Grid.Row className="errorpage" centered>
		<GridColumn textAlign="center">
			<Grid.Row>
				<Header as="h2" icon>
					<Icon name="exclamation circle" color="red" />
					Something went wrong in out servers
					<Header.Subheader color="red">
						Feel free to contact us if the problem persists.
					</Header.Subheader>
				</Header>
			</Grid.Row>
			<Grid.Row>
				<Button color="black" onClick={() => browserHistory.push("/")}>
					Back to home
				</Button>
			</Grid.Row>
		</GridColumn>
	</Grid.Row>
);
