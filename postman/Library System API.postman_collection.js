{
  "item"; [
    {
      "name": "Books",
      "item": [
        {
          "name": "create book",
          "request": {
            "method": "GET",
            "header": []
          },
          "response": []
        },
        {
          "name": "get book",
          "request": {
            "method": "GET",
            "header": []
          },
          "response": []
        },
        {
          "name": "update book",
          "request": {
            "method": "GET",
            "header": []
          },
          "response": []
        },
        {
          "name": "delete",
          "request": {
            "method": "GET",
            "header": []
          },
          "response": []
        },
        {
          "name": "borrow book",
          "request": {
            "method": "GET",
            "header": []
          },
          "response": []
        },
        {
          "name": "return book",
          "request": {
            "method": "GET",
            "header": []
          },
          "response": []
        }
      ]
    },
    {
      "name": "Students",
      "item": [
        {
          "name": "create",
          "request": {
            "method": "GET",
            "header": []
          },
          "response": []
        },
        {
          "name": "get",
          "request": {
            "method": "GET",
            "header": []
          },
          "response": []
        }
      ]
    },
    {
      "name": "Authors",
      "item": []
    },
    {
      "name": "Library Attendants",
      "item": [
        {
          "name": "creat",
          "request": {
            "method": "POST",
            "header": [],
            "body": {
              "mode": "raw",
              "raw": "{\r\n    \"name\": \"Admin tech\",\r\n    \"email\": \"tech@gmail.com\"\r\n}",
              "options": {
                "raw": {
                  "language": "json"
                }
              }
            },
            "url": {
              "raw": "http://localhost:2020/libraryAttendants",
              "protocol": "http",
              "host": [
                "localhost"
              ],
              "port": "2020",
              "path": [
                "libraryAttendants"
              ]
            }
          },
          "response": []
        }
      ]
    }
  ]
}