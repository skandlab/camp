import React, { Component } from "react";
import {
	Form,
	Dropdown,
	Button,
	Segment,
	Icon,
	Header,
	DropdownItemProps,
	Dimmer,
	Loader
} from "semantic-ui-react";
import { requestBrowseOptions } from "../../../utils/backendRequests";
import { browserHistory } from "../../../utils/browserHistory";
import { ROUTES } from "../../../utils/routes";

interface Props {
	handleSubmitButton: (pathwayKeggId: string, tumorType: string) => void;
	isFetchingDataBarPlot: boolean;
	pathwayKeggIdFromRoute: string;
	tumorTypeFromRoute: string;
}

interface State {
	pathwayOptions: DropdownItemProps[];
	tumorOptions: DropdownItemProps[];
	currentPathwayOption: DropdownItemProps;
	currentTumorOption: DropdownItemProps;
}

export class SearchMenu extends Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			pathwayOptions: [],
			tumorOptions: [],
			currentPathwayOption: { text: "", value: "" },
			currentTumorOption: { text: "", value: "" }
		};
	}

	componentDidMount() {
		requestBrowseOptions()
			.then(resp =>
				this.setState({
					...resp.data,
					currentPathwayOption:
						this.props.pathwayKeggIdFromRoute === ""
							? this.state.currentPathwayOption
							: resp.data["pathwayOptions"].find(
									(option: DropdownItemProps) =>
										option.value ===
										this.props.pathwayKeggIdFromRoute
							  )!,
					currentTumorOption:
						this.props.tumorTypeFromRoute === ""
							? this.state.currentTumorOption
							: resp.data["tumorOptions"].find(
									(option: DropdownItemProps) =>
										option.value ===
										this.props.tumorTypeFromRoute
							  )!
				})
			)
			.catch(_ => browserHistory.push(ROUTES.Error.push()));
	}

	render() {
		return this.state.pathwayOptions.length > 0 &&
			this.state.tumorOptions.length > 0 ? (
			<Segment padded="very">
				<Header as="h3">
					<Icon name="search" />
					Browse information about a single pathway
				</Header>
				<Form>
					<Form.Field>
						<label>Select pathway</label>
						<Dropdown
							fluid
							search
							selection
							value={this.state.currentPathwayOption.value}
							options={this.state.pathwayOptions.map(val => {
								return {
									text: val.text,
									value: val.value
								};
							})}
							onChange={(_, { value }) =>
								this.setState({
									currentPathwayOption: this.state.pathwayOptions.find(
										option => option.value === value
									)!
								})
							}
						/>
					</Form.Field>
					<Form.Field>
						<label>Select tumor type</label>
						<Dropdown
							fluid
							selection
							value={this.state.currentTumorOption.value}
							options={this.state.tumorOptions.map(val => {
								return {
									text: val.text,
									value: val.value
								};
							})}
							onChange={(_, { value }) =>
								this.setState({
									currentTumorOption: this.state.tumorOptions.find(
										option => option.value === value
									)!
								})
							}
						/>
					</Form.Field>
					<Form.Field>
						<Button
							color="green"
							loading={this.props.isFetchingDataBarPlot}
							disabled={
								this.state.currentTumorOption.length === 0 ||
								this.state.currentPathwayOption.length === 0
							}
							onClick={() =>
								this.props.handleSubmitButton(
									this.state.currentPathwayOption
										.value as string,
									this.state.currentTumorOption
										.value as string
								)
							}
						>
							Get the information
						</Button>
					</Form.Field>
				</Form>
			</Segment>
		) : (
			<Dimmer active page>
				<Loader size="big" />
			</Dimmer>
		);
	}
}
