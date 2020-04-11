import React from "react";
import { Message, Grid, MessageProps } from "semantic-ui-react";
import { GridColumn } from "../../styled/gridColumn";
import axios from "axios";
import { urlBanner } from "../../../utils/api";

interface State {
	render: boolean;
	props?: MessageProps;
}

const request_banner_dict = () => axios(urlBanner());

export class Banner extends React.Component<{}, State> {
	constructor(props: {}) {
		super(props);

		this.state = {
			render: false
		};
	}

	componentDidMount() {
		request_banner_dict().then(resp => this.setState({ ...resp.data }));
	}

	render() {
		return this.state.render ? (
			<Grid.Row centered>
				<GridColumn textAlign="center">
					<Message {...this.state.props} />
				</GridColumn>
			</Grid.Row>
		) : null;
	}
}
