import React from "react";
import { Grid } from "semantic-ui-react";
import { Router, Switch, Route, Redirect } from "react-router-dom";

import { Home } from "./pageHome";
import { PathwayImage } from "./pageHeatmapImage";
import { ErrorPage } from "./pageError";
import { Navbar } from "../designSystem/navbar";

import {
	ROUTE_HOME,
	ROUTE_INFO,
	ROUTE_ERROR,
	ROUTE_HEATMAP,
	ROUTE_PATHWAY_SEARCH,
	ROUTE_TEAM
} from "../../utils/constants";
import { browserHistory } from "../../utils/browser_history";
import { HeatMapPage } from "./pageHeatmap";
import { SearchPage } from "./pageSearch";
import { PageTeam } from "./pageTeam";

interface State {
	currentUrl: string;
}

export class AppRouter extends React.Component<{}, State> {
	constructor(props: {}) {
		super(props);

		this.state = {
			currentUrl: window.location.pathname
		};
	}

	componentWillMount() {
		//@ts-ignore
		this.unlisten = browserHistory.listen(location => {
			this.setState({ currentUrl: location.pathname });
		});
	}

	componentWillUnmount() {
		//@ts-ignore
		this.unlisten();
	}

	render() {
		return (
			<Grid stackable>
				<Navbar {...this.state} />
				<Router history={browserHistory}>
					<Switch>
						<Route exact path={ROUTE_HOME} component={Home} />
						<Route exact path={ROUTE_ERROR} component={ErrorPage} />
						<Route
							exact
							path={ROUTE_INFO}
							component={PathwayImage}
						/>
						<Route
							exact
							path={ROUTE_HEATMAP}
							component={HeatMapPage}
						/>
						<Route
							exact
							path={ROUTE_PATHWAY_SEARCH}
							component={SearchPage}
						/>
						<Route exact path={ROUTE_TEAM} component={PageTeam} />
						<Redirect from="*" to="/ui" />
					</Switch>
				</Router>
			</Grid>
		);
	}
}
