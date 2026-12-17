# Devdeploy - Build the application container

From the repository root, build the Docker image:

```bash
docker build -t devdeploy .
```

## Run the application container

Start the container and publish port 5005:

```bash
docker run --name devdeploy-app --publish 8000:5005 devdeploy
```

The API will be available at `http://localhost:8000`.

To run the container in the background, add `--detach`:

```bash
docker run --detach --name devdeploy-app --publish 8000:5005 devdeploy
```

Check the container health endpoint:

```bash
curl http://localhost:8000/health
```

## Stop and remove the container

```bash
docker stop devdeploy-app
docker rm devdeploy-app
```
