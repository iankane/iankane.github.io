import { useState } from "react";
import useFocus from './AutoFocus.jsx';
import { Form, Button, Row, Col, Container, Stack, ListGroup } from "react-bootstrap";

const Home = () => {
  const [input, setInput] = useState("");
  const [options, setOptions] = useState([]);
  const [history, setHistory] = useState(JSON.parse(localStorage.getItem(location.path + "History")));

  const inputRef = useFocus();

  var addToList = () => {
    if (input != "") {
      setOptions([
        ...options,
        { title: input, isSelected: false }
      ]);
      setInput("");
    }
  }

  var addTitleToList = (title) => {
    setOptions([
      ...options,
      { title: title, isSelected: false }
    ]);
  }

  var handleChange = (setter) => {
    return (e) => {
      setter(e.target.value);
    };
  };

  var handleEnter = (e) => {
    if (e != null && e.key === 'Enter') {
      addToList(e);
    }
  };

  var handleRemoveFromList = (e) => {
    if (e != null) {
      var title = e.target.innerHTML;
      var tempOptions = options.filter((o) => o.title != title)
      setOptions(tempOptions);
    }
  };

  var handleAddButtonClick = (e) => {
    addToList(e);
  };

  var handleAddToChoices = (e) => {
    addTitleToList(e.target.dataset.key);
  };

  var handlePullButtonClick = (e) => {
    var choice = Math.floor(Math.random() * options.length);
    var opt = options.slice();
    opt.forEach(option => {
      option.isSelected = false;
    });
    opt[choice].isSelected = true;
    setOptions(opt);
    saveHistory();
  };

  var saveHistory = () => {
    if (history == null) {
      setHistory([]);
    }
    let tmpHistory = history.slice();
    options.forEach(option => {
      let tmp = null;
      if (tmpHistory != null && tmpHistory.length > 0) {
        tmp = tmpHistory.find((element) => element.title == option.title)
      } else {
        tmpHistory = [];
      }
      if (tmp != null && !option.isSelected) {
        let charat = tmpHistory.indexOf(tmp);
        tmp.count++;
        tmpHistory[charat] = tmp;
      } else if (tmp != null && option.isSelected) {
        tmpHistory.splice(tmpHistory.indexOf(option), 1);
      } else {
        tmp = { title: option.title, count: 1, isSelected: false };
        tmpHistory.push(tmp);
      }
    });
    setHistory(tmpHistory);
    let stringified = JSON.stringify(tmpHistory);
    localStorage.setItem(location.path + "History", stringified);
  }


  return (
    <>
      <Container data-bs-theme="dark" style={{ marginTop: 30 + 'px' }}>
        <Row>
          <Col className="col-md-6">
            <Form.Control
              value={input}
              onChange={handleChange(setInput)}
              onKeyDown={handleEnter}
              placeholder="Option"
              ref={inputRef}
            />
            <Stack gap={2} className="col-md-4 mx-auto">
              <Button onClick={handleAddButtonClick}>Add to selection</Button>
              <Button style={{ background: "green" }} onClick={handlePullButtonClick}>Pick from a hat!</Button>
            </Stack>
          </Col>
          <Col className="col-md-6">
            <ListGroup >
              {options.map(option => (
                <ListGroup.Item key={option.title} style={{ color: "ivory", background: option.isSelected ? "green" : "grey" }} onClick={handleRemoveFromList}>{option.title}</ListGroup.Item>
              ))}
            </ListGroup>
          </Col>
        </Row>
        <Row>
          <ListGroup >
            {history?.map(option => (
              <ListGroup.Item key={option.title} data-key={option.title} style={{ color: "ivory" }} onClick={handleAddToChoices}>{option.title + " : " + option.count}</ListGroup.Item>
            ))}
          </ListGroup>
        </Row>
      </Container>
    </>
  );
};

export default Home;
